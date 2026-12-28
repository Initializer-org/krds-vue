import { Teleport, computed, defineComponent, h, nextTick, onBeforeUnmount, onMounted, ref, useId, vShow, watch, withDirectives } from 'vue'
import type { PropType } from 'vue'
import type { BaseFormProps, KrdsClassValue, Size } from '@/types'
import KrdsButton from '@/components/KrdsButton/KrdsButton'
import { useDatePicker } from '@/composables/useDatePicker'
import { useClickOutside } from '@/composables/useClickOutside'
import { classProp } from '@/utils/classProp'

// ========================
// 타입 정의
// ========================

/**
 * 캘린더 날짜 정보
 */
interface CalendarDay {
  day: number
  dateString: string
  isCurrentMonth: boolean
  isToday: boolean
  isPrevMonth: boolean
  isNextMonth: boolean
  isSunday: boolean
  isSaturday: boolean
}

/**
 * 액션 버튼 정보
 */
interface ActionButton {
  id: string
  label: string
  class: string | undefined
  variant: 'primary' | 'tertiary' | undefined
  size: Size
  handler: () => void
}

/**
 * KRDS DateInput 컴포넌트 속성
 */
export interface KrdsDateInputProps extends BaseFormProps {
  /** 선택된 날짜 값 */
  modelValue?: string
  /** 입력 크기 */
  size?: Size
  /** 플레이스홀더 */
  placeholder?: string
  /** 비활성화 여부 */
  disabled?: boolean
  /** 읽기 전용 여부 */
  readonly?: boolean
  /** 자동 포커스 */
  autofocus?: boolean
  /** 일정이 있는 날짜 배열 (YYYY.MM.DD 형식) */
  eventDates?: string[]
  /** 휴일 날짜 배열 (YYYY.MM.DD 형식) */
  holidays?: string[]
  /** 초기 표시 년도 (기본: 현재 년도) */
  initialYear?: number
  /** 초기 표시 월 (기본: 현재 월) */
  initialMonth?: number
  /** 달력을 body에 렌더 (overflow로 잘리는 컨테이너 안에서 사용. 모달 안에서는 쓰지 않음) */
  teleport?: boolean
}

/**
 * KRDS DateInput 컴포넌트 이벤트
 */
export interface KrdsDateInputEmits {
  (e: 'update:modelValue', value: string): void
  (e: 'input', event: Event): void
  (e: 'change', event: Event): void
  (e: 'focus', event: FocusEvent): void
  (e: 'blur', event: FocusEvent): void
}

/** 요일 헤더 */
const WEEKDAY_LABELS = ['일', '월', '화', '수', '목', '금', '토']

/** 실제로 있는 YYYY.MM.DD 날짜인지 (2025.02.30 등은 제외) */
const isValidDate = (value: string) => {
  const [, year, month, day] = /^(\d{4})\.(\d{2})\.(\d{2})$/.exec(value) ?? []
  const date = new Date(Number(year), Number(month) - 1, Number(day))
  return date.getMonth() === Number(month) - 1 && date.getDate() === Number(day)
}

/** 열린 달력의 닫기 함수 (원본처럼 달력을 열면 다른 달력은 모두 닫는다) */
const openCalendars = /* @__PURE__ */ new Set<(returnFocus?: boolean) => void>()

export default /* @__PURE__ */ defineComponent({
  name: 'KrdsDateInput',
  props: {
    /** 선택된 날짜 값 */
    modelValue: {
      type: String,
      default: undefined
    },
    /** 입력 크기 */
    size: {
      type: String as PropType<Size>,
      default: 'medium'
    },
    /** 플레이스홀더 */
    placeholder: {
      type: String,
      default: 'YYYY.MM.DD'
    },
    /** 폼 필드 이름 */
    name: {
      type: String,
      default: undefined
    },
    /** 필수 입력 여부 */
    required: {
      type: Boolean,
      default: false
    },
    /** 읽기 전용 여부 */
    readonly: {
      type: Boolean,
      default: false
    },
    /** 비활성화 여부 */
    disabled: {
      type: Boolean,
      default: false
    },
    /** 자동 포커스 */
    autofocus: {
      type: Boolean,
      default: false
    },
    /** 일정이 있는 날짜 배열 (YYYY.MM.DD 형식) */
    eventDates: {
      type: Array as PropType<string[]>,
      default: () => []
    },
    /** 휴일 날짜 배열 (YYYY.MM.DD 형식) */
    holidays: {
      type: Array as PropType<string[]>,
      default: () => []
    },
    /** 초기 표시 년도 (기본: 현재 년도) */
    initialYear: {
      type: Number,
      default: undefined
    },
    /** 초기 표시 월 (기본: 현재 월) */
    initialMonth: {
      type: Number,
      default: undefined
    },
    /** 달력을 body에 렌더 (overflow로 잘리는 컨테이너 안에서 사용. 모달 안에서는 쓰지 않음) */
    teleport: {
      type: Boolean,
      default: false
    },
    /** CSS 클래스 */
    class: classProp,
    /** HTML ID */
    id: {
      type: String,
      default: undefined
    }
  },
  /* eslint-disable @typescript-eslint/no-unused-vars -- 검증 함수 시그니처는 이벤트 타입 문서화용 */
  emits: {
    /** 날짜를 입력하거나 달력에서 고를 때 (v-model) */
    'update:modelValue': (value: string) => true,
    /** 입력할 때 (네이티브 input) */
    input: (event: Event) => true,
    /** 값이 확정됐을 때 (네이티브 change) */
    change: (event: Event) => true,
    /** 초점을 받았을 때 */
    focus: (event: FocusEvent) => true,
    /** 초점을 잃었을 때 */
    blur: (event: FocusEvent) => true
  },
  /* eslint-enable @typescript-eslint/no-unused-vars */
  setup(props, { emit }) {
    // ========================
    // 상태 관리
    // ========================

    // DOM 참조
    const datePickerAreaRef = ref<HTMLElement>()
    const datePickerButtonRef = ref<HTMLButtonElement>()

    // 반응형 상태
    const isCalendarOpen = ref(false)
    const activeDropdown = ref<'year' | 'month' | null>(null)
    // 원본처럼 위로 여는 것이 기본이고, 위 공간이 모자라고 아래가 더 넓으면 아래로 연다
    const openUpward = ref(true)
    const teleportStyle = ref<Record<string, string>>()
    const isMounted = ref(false)
    onMounted(() => (isMounted.value = true))

    /** 입력 행 바로 아래에 달력 영역을 둔다 (body로 렌더할 때 원래 자리와 같은 위치) */
    const updateTeleportPosition = () => {
      const rect = datePickerButtonRef.value?.parentElement?.getBoundingClientRect()
      if (!rect) return
      teleportStyle.value = {
        position: 'absolute',
        top: `${rect.bottom + window.scrollY}px`,
        left: `${rect.left + window.scrollX}px`,
        width: `${rect.width}px`
      }
    }

    const updatePlacement = () => {
      const rect = datePickerButtonRef.value?.parentElement?.getBoundingClientRect()
      const calendarWrap = datePickerAreaRef.value?.querySelector<HTMLElement>('.calendar-wrap')
      if (!rect || !calendarWrap) return
      const spaceAbove = rect.top
      const spaceBelow = window.innerHeight - rect.bottom
      openUpward.value = spaceAbove >= calendarWrap.offsetHeight || spaceAbove >= spaceBelow
      if (props.teleport) updateTeleportPosition()
    }

    const togglePositionListeners = (enabled: boolean) => {
      const method = enabled ? 'addEventListener' : 'removeEventListener'
      // 스크롤 컨테이너 안의 입력 필드도 따라가도록 capture로 모든 스크롤을 받는다
      window[method]('scroll', updateTeleportPosition, { capture: true })
      window[method]('resize', updateTeleportPosition)
    }

    watch(isCalendarOpen, async isOpen => {
      if (props.teleport) togglePositionListeners(isOpen)
      if (!isOpen) return
      await nextTick()
      updatePlacement()
    })
    onBeforeUnmount(() => togglePositionListeners(false))

    // ========================
    // Composables
    // ========================

    // 날짜 선택기 composable 사용
    const {
      currentYear,
      currentMonth,
      selectedStartDate,
      selectedEndDate,
      yearOptions,
      monthOptions,
      prevMonth,
      nextMonth,
      handleDateSelection,
      selectToday,
      isDateInSelectedRange
    } = useDatePicker(props.initialYear, props.initialMonth)

    // 달력 닫기. 취소·확인·Esc·달력 버튼으로 닫으면 초점을 달력 버튼으로 돌려주고,
    // 바깥 클릭과 다른 달력 열기로 닫히면 사용자가 옮긴 초점을 그대로 둔다
    const closeAllDatePickers = (returnFocus = true) => {
      if (returnFocus && isCalendarOpen.value) {
        datePickerButtonRef.value?.focus()
      }

      isCalendarOpen.value = false
      activeDropdown.value = null
      openCalendars.delete(closeAllDatePickers)
    }
    onBeforeUnmount(() => openCalendars.delete(closeAllDatePickers))

    // 외부 클릭 감지 활성화
    useClickOutside(datePickerAreaRef, () => closeAllDatePickers(false), '.calendar-conts')

    /**
     * 날짜 입력 클래스
     */
    const inputClasses = computed(() => {
      const classes: KrdsClassValue[] = ['krds-input', 'datepicker', 'cal']

      if (props.size) {
        classes.push(props.size)
      }

      if (props.class) {
        classes.push(props.class)
      }

      return classes
    })

    /**
     * 폼 콘텐츠 클래스
     */
    const formContsClasses = computed(() => {
      const classes = ['form-conts', 'calendar-conts']
      return classes
    })

    // ========================
    // Computed Properties
    // ========================

    /**
     * 캘린더 영역 클래스
     */
    const calendarAreaClasses = computed(() => ({
      'krds-calendar-area': true,
      active: isCalendarOpen.value
    }))

    const calendarGrid = computed<CalendarDay[][]>(() => {
      const year = currentYear.value
      const month = currentMonth.value
      const firstDate = new Date(year, month - 1, 1)
      const startDate = new Date(firstDate)

      // 첫 번째 날의 요일만큼 이전 달 날짜 추가 (일요일이 0)
      startDate.setDate(startDate.getDate() - firstDate.getDay())

      const weeks: CalendarDay[][] = []
      const currentDate = new Date(startDate)

      // 6주 생성
      for (let week = 0; week < 6; week++) {
        const days: CalendarDay[] = []

        for (let day = 0; day < 7; day++) {
          const dateString = `${currentDate.getFullYear()}.${String(currentDate.getMonth() + 1).padStart(2, '0')}.${String(currentDate.getDate()).padStart(2, '0')}`
          const dayOfWeek = currentDate.getDay()

          days.push({
            day: currentDate.getDate(),
            dateString,
            isCurrentMonth: currentDate.getMonth() === month - 1,
            isToday: currentDate.toDateString() === new Date().toDateString(),
            isPrevMonth: currentDate < firstDate,
            isNextMonth: currentDate.getMonth() !== month - 1 && currentDate > firstDate,
            isSunday: dayOfWeek === 0,
            isSaturday: dayOfWeek === 6
          })

          currentDate.setDate(currentDate.getDate() + 1)
        }

        weeks.push(days)
      }

      return weeks
    })

    /**
     * 셀 클래스 계산
     */
    const getCellClasses = (day: CalendarDay) => {
      const classes: string[] = []

      // 이전/다음 달 날짜
      if (day.isPrevMonth) classes.push('old')
      if (day.isNextMonth) classes.push('new')

      // 오늘 날짜
      if (day.isToday) classes.push('today')

      // 일요일은 기본적으로 day-off
      if (day.isSunday) classes.push('day-off')

      // props로 전달받은 휴일 체크
      if (props.holidays?.includes(day.dateString)) {
        classes.push('day-off')
      }

      // props로 전달받은 이벤트 날짜 체크
      if (props.eventDates?.includes(day.dateString)) {
        classes.push('day-event')
      }

      // 선택된 날짜 범위 체크 (현재 월의 날짜만)
      if (day.isCurrentMonth) {
        const rangeInfo = isDateInSelectedRange(day.dateString)
        if (rangeInfo.isInRange) {
          classes.push('period')
          if (rangeInfo.isStart) classes.push('start')
          if (rangeInfo.isEnd) classes.push('end')
        }
      }

      return classes
    }

    /**
     * 액션 버튼 설정
     */
    const calendarId = useId()
    const actionButtons = computed<ActionButton[]>(() => [
      {
        id: 'get-today',
        label: '오늘',
        class: 'text',
        variant: undefined,
        size: 'small' as const,
        handler: selectToday
      },
      {
        id: 'cancel-btn',
        label: '취소',
        class: undefined,
        variant: 'tertiary' as const,
        size: 'small' as const,
        handler: () => closeAllDatePickers()
      },
      {
        id: 'confirm-btn',
        label: '확인',
        class: undefined,
        variant: 'primary' as const,
        size: 'small' as const,
        handler: confirmSelection
      }
    ])

    // ========================
    // Methods
    // ========================

    /**
     * 드롭다운 토글
     */
    /** 연/월 버튼으로 초점 이동 (목록이 숨겨질 때 초점 유실 방지) */
    const focusSwitchButton = (type: 'year' | 'month') => {
      datePickerAreaRef.value?.querySelector<HTMLElement>(`.btn-cal-switch.${type}`)?.focus()
    }

    const toggleDropdown = (type: 'year' | 'month') => {
      if (activeDropdown.value === type) {
        activeDropdown.value = null
      } else {
        activeDropdown.value = type
      }
    }

    /**
     * 연도 선택
     */
    const selectYear = (year: number) => {
      currentYear.value = year
      activeDropdown.value = null
    }

    /**
     * 월 선택
     */
    const selectMonth = (month: number) => {
      currentMonth.value = month
      activeDropdown.value = null
    }

    /**
     * 선택 확인
     */
    const confirmSelection = () => {
      if (selectedStartDate.value) {
        if (selectedEndDate.value && selectedStartDate.value !== selectedEndDate.value) {
          // 범위 선택
          const rangeValue = `${selectedStartDate.value} ~ ${selectedEndDate.value}`
          emit('update:modelValue', rangeValue)
        } else {
          // 단일 선택
          emit('update:modelValue', selectedStartDate.value)
        }
        closeAllDatePickers()
      }
    }

    /**
     * 달력의 선택과 표시 월을 v-model 값에 맞춘다. 값이 비었거나 날짜가 아니면 선택만 비우고 보던 달을 유지한다
     */
    const syncWithValue = () => {
      const [start, end = start] = (props.modelValue ?? '').split(' ~ ')
      const valid = isValidDate(start) && isValidDate(end)
      selectedStartDate.value = valid ? start : null
      selectedEndDate.value = valid ? end : null
      if (valid) {
        currentYear.value = Number(start.slice(0, 4))
        currentMonth.value = Number(start.slice(5, 7))
      }
    }

    /**
     * 캘린더 열기
     */
    const openDatePicker = () => {
      syncWithValue()
      openCalendars.forEach(close => close(false))
      openCalendars.add(closeAllDatePickers)
      isCalendarOpen.value = true
      activeDropdown.value = null

      // 포커스 이동
      setTimeout(() => {
        const calendarWrap = datePickerAreaRef.value?.querySelector('.calendar-wrap') as HTMLElement
        calendarWrap?.focus()
      }, 50)
    }

    /**
     * 날짜 선택기 토글
     */
    const handleDatePickerToggle = () => {
      if (isCalendarOpen.value) {
        closeAllDatePickers()
      } else {
        openDatePicker()
      }
    }

    /**
     * 키보드 이벤트 처리
     */
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.code === 'Escape') {
        // Esc를 처리했다고 표시해 바깥 모달까지 닫히지 않게 한다
        event.preventDefault()
        if (activeDropdown.value) {
          // 목록이 숨으며 초점을 잃지 않게 연/월 버튼으로 옮긴다
          focusSwitchButton(activeDropdown.value)
          activeDropdown.value = null
        } else if (isCalendarOpen.value) {
          closeAllDatePickers()
        }
      }
    }

    // ========================
    // Event Handlers
    // ========================

    /**
     * 입력 이벤트 핸들러
     */
    const handleInput = (event: Event) => {
      const target = event.target as HTMLInputElement
      emit('update:modelValue', target.value)
      emit('input', event)
    }

    /**
     * 변경 이벤트 핸들러
     */
    const handleChange = (event: Event) => {
      emit('change', event)
    }

    /**
     * 포커스 이벤트 핸들러
     */
    const handleFocus = (event: FocusEvent) => {
      emit('focus', event)
    }

    /**
     * 블러 이벤트 핸들러
     */
    const handleBlur = (event: FocusEvent) => {
      emit('blur', event)
    }

    // ========================
    // Render
    // ========================

    /**
     * 연/월 드롭다운
     */
    const renderSwitchDropdown = (type: 'year' | 'month') => {
      const isYear = type === 'year'
      const options = isYear ? yearOptions.value : monthOptions.value
      const currentValue = isYear ? currentYear.value : currentMonth.value
      const format = (value: number) => (isYear ? `${value}년` : `${value.toString().padStart(2, '0')}월`)
      const isOpen = activeDropdown.value === type

      return h('div', { class: 'calendar-drop-down' }, [
        h(
          'button',
          {
            type: 'button',
            class: `btn-cal-switch ${type}`,
            'aria-label': isYear ? '연도 선택' : '월 선택',
            'aria-expanded': isOpen,
            onClick: () => toggleDropdown(type)
          },
          format(currentValue)
        ),
        withDirectives(
          h('div', { class: ['calendar-select', isYear ? 'calendar-year-wrap' : 'calendar-mon-wrap', { active: isOpen }] }, [
            h(
              'ul',
              { class: `sel ${type}` },
              options.map(option =>
                h('li', { key: option }, [
                  h(
                    'button',
                    {
                      type: 'button',
                      class: { active: option === currentValue },
                      onClick: () => {
                        if (isYear) selectYear(option)
                        else selectMonth(option)
                        focusSwitchButton(type)
                      }
                    },
                    format(option)
                  )
                ])
              )
            )
          ]),
          [[vShow, isOpen]]
        )
      ])
    }

    /**
     * 캘린더 표
     */
    const renderCalendarTable = () =>
      h('table', { class: 'calendar-tbl' }, [
        h('caption', null, `${currentYear.value}년 ${currentMonth.value.toString().padStart(2, '0')}월`),
        h('thead', null, [
          h(
            'tr',
            null,
            WEEKDAY_LABELS.map(label => h('th', null, label))
          )
        ]),
        h(
          'tbody',
          null,
          calendarGrid.value.map((week, weekIndex) =>
            h(
              'tr',
              { key: weekIndex },
              week.map((day, dayIndex) =>
                h('td', { key: dayIndex, class: getCellClasses(day), 'data-date': day.dateString }, [
                  h(
                    'button',
                    {
                      type: 'button',
                      class: 'btn-set-date',
                      // 이전·다음 달 날짜는 고를 수 없다 (공식 krds-react와 같게)
                      disabled: !day.isCurrentMonth,
                      'aria-pressed': isDateInSelectedRange(day.dateString).isInRange ? 'true' : 'false',
                      onClick: () => handleDateSelection(day.dateString)
                    },
                    [h('span', null, String(day.day))]
                  )
                ])
              )
            )
          )
        )
      ])

    return () =>
      h('div', { class: 'form-conts' }, [
        h('div', { class: formContsClasses.value }, [
          h('div', { class: 'calendar-input' }, [
            h('input', {
              id: props.id,
              name: props.name,
              class: inputClasses.value,
              placeholder: props.placeholder,
              value: props.modelValue,
              readonly: props.readonly,
              disabled: props.disabled,
              required: props.required,
              autofocus: props.autofocus,
              type: 'text',
              onInput: handleInput,
              onChange: handleChange,
              onFocus: handleFocus,
              onBlur: handleBlur
            }),
            h(
              'button',
              {
                ref: datePickerButtonRef,
                class: `krds-btn ${props.size || 'medium'} icon form-btn-datepicker`,
                disabled: props.disabled,
                'aria-expanded': isCalendarOpen.value,
                type: 'button',
                onClick: handleDatePickerToggle
              },
              [h('span', { class: 'sr-only' }, '달력 열기'), h('i', { class: 'svg-icon ico-calendar' })]
            )
          ]),
          h(Teleport, { to: 'body', disabled: !(props.teleport && isMounted.value) }, [
            h(
              'div',
              { ref: datePickerAreaRef, class: calendarAreaClasses.value, style: props.teleport ? teleportStyle.value : undefined },
              [
                withDirectives(
                  h(
                    'div',
                    {
                      class: ['calendar-wrap', { bottom: openUpward.value }],
                      'aria-label': '달력',
                      tabindex: '0',
                      onKeydown: handleKeydown
                    },
                    // 서버(빌드) 시각의 달력이 HTML에 남아 하이드레이션 뒤 날짜가 어긋나지 않게 마운트한 뒤에 그린다
                    isMounted.value
                      ? [
                          // 캘린더 헤더
                          h('div', { class: 'calendar-head' }, [
                            h('button', { type: 'button', class: 'btn-cal-move prev', onClick: prevMonth }, [
                              h('span', { class: 'sr-only' }, '이전 달')
                            ]),
                            h('div', { class: 'calendar-switch-wrap' }, [renderSwitchDropdown('year'), renderSwitchDropdown('month')]),
                            h('button', { type: 'button', class: 'btn-cal-move next', onClick: nextMonth }, [
                              h('span', { class: 'sr-only' }, '다음 달')
                            ])
                          ]),
                          // 캘린더 바디
                          h('div', { class: 'calendar-body' }, [h('div', { class: 'calendar-table-wrap' }, [renderCalendarTable()])]),
                          // 캘린더 푸터
                          h('div', { class: 'calendar-footer' }, [
                            h(
                              'div',
                              { class: 'calendar-btn-wrap' },
                              actionButtons.value.map(action =>
                                h(
                                  KrdsButton,
                                  {
                                    id: `${calendarId}-${action.id}`,
                                    key: action.id,
                                    class: action.class,
                                    variant: action.variant,
                                    size: action.size,
                                    onClick: action.handler
                                  },
                                  { default: () => action.label }
                                )
                              )
                            )
                          ])
                        ]
                      : undefined
                  ),
                  [[vShow, isCalendarOpen.value]]
                )
              ]
            )
          ])
        ])
      ])
  }
})
