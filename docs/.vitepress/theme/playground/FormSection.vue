<script setup lang="ts">
  import { computed, nextTick, ref, watch, watchPostEffect } from 'vue'
  import {
    KrdsButton,
    KrdsCheckArea,
    KrdsCheckbox,
    KrdsDateInput,
    KrdsFileUpload,
    KrdsFormGroup,
    KrdsFormHint,
    KrdsFormLabel,
    KrdsInput,
    KrdsModal,
    KrdsRadio,
    KrdsSelect,
    KrdsTextarea,
    KrdsToggleSwitch
  } from '@krds.ui/vue'
  import type { FileInfo } from '@krds.ui/vue'

  const initial = () => ({ name: '', phone: '', type: '', date: '', content: '', receive: 'online', agree: false, notify: true })
  const form = ref(initial())
  const application = ref<HTMLFormElement>()
  const calendarKey = ref(0)
  // 달력의 임시 선택은 닫을 때 버리고 입력값은 v-model에 남긴다.
  watch(
    [application, calendarKey],
    ([root], _, onCleanup) => {
      const trigger = root?.querySelector<HTMLButtonElement>('.form-btn-datepicker')
      if (!trigger) return
      const observer = new MutationObserver(async () => {
        if (trigger.getAttribute('aria-expanded') !== 'false') return
        const returnFocus = document.activeElement === trigger
        calendarKey.value++
        await nextTick()
        if (returnFocus) root?.querySelector<HTMLButtonElement>('.form-btn-datepicker')?.focus({ preventScroll: true })
      })
      observer.observe(trigger, { attributes: true, attributeFilter: ['aria-expanded'] })
      onCleanup(() => observer.disconnect())
    },
    { flush: 'post' }
  )
  const files = ref<FileInfo[]>([])
  const validCount = computed(() => files.value.filter(file => file.status !== 'error').length)
  const invalidFile = computed(() => validCount.value !== files.value.length)
  // 업로드 컴포넌트가 상한값 이상을 거부하므로 10MB까지 허용한다.
  const maxFileSize = 10 * 1024 * 1024 + 1
  const submitted = ref(false)
  const done = ref(false)

  const types = [
    { value: 'certificate', label: '증명서 발급' },
    { value: 'report', label: '신고' },
    { value: 'proposal', label: '제안·건의' }
  ]

  const errors = computed(() => ({
    name: submitted.value && !form.value.name.trim() ? '이름을 입력해 주세요.' : '',
    type: submitted.value && !form.value.type ? '신청 유형을 선택해 주세요.' : '',
    agree: submitted.value && !form.value.agree ? '개인정보 수집·이용에 동의해 주세요.' : ''
  }))

  // KrdsInput과 KrdsSelect는 추가 속성을 바깥 div에 붙이므로 실제 입력칸에 오류 안내를 연결한다.
  watchPostEffect(() => {
    const root = application.value
    if (!root) return
    for (const key of ['name', 'type'] as const) {
      const input = root.querySelector<HTMLInputElement | HTMLSelectElement>('#pg-' + key)!
      input.required = true
      input.setAttribute('aria-invalid', String(!!errors.value[key]))
      if (errors.value[key]) input.setAttribute('aria-describedby', 'pg-' + key + '-error')
      else input.removeAttribute('aria-describedby')
    }
  })

  async function submit() {
    submitted.value = true
    const missing = errors.value.name
      ? 'pg-name'
      : errors.value.type
        ? 'pg-type'
        : invalidFile.value
          ? 'pg-files'
          : errors.value.agree
            ? 'pg-agree'
            : ''
    if (!missing) {
      done.value = true
      return
    }
    await nextTick()
    document.getElementById(missing)?.focus()
  }

  function reset() {
    form.value = initial()
    files.value = []
    submitted.value = false
  }
</script>

<template>
  <section class="pg-section" aria-labelledby="pg-apply-title">
    <h3 id="pg-apply-title">민원 신청서</h3>
    <p class="pg-hint">가상의 이름과 예시 파일로 연습하세요. 필수 항목을 비우면 첫 번째 오류로 이동합니다.</p>

    <form ref="application" class="pg-stack" novalidate @submit.prevent="submit">
      <KrdsFormGroup>
        <KrdsFormLabel for="pg-name">이름 (필수)</KrdsFormLabel>
        <KrdsInput id="pg-name" v-model="form.name" required placeholder="홍길동" :state="errors.name ? 'error' : 'default'" />
        <KrdsFormHint v-if="errors.name" id="pg-name-error" type="error">{{ errors.name }}</KrdsFormHint>
      </KrdsFormGroup>

      <KrdsFormGroup>
        <KrdsFormLabel for="pg-phone">연락처 (선택)</KrdsFormLabel>
        <KrdsInput id="pg-phone" v-model="form.phone" type="tel" autocomplete="off" placeholder="010-0000-0000" />
      </KrdsFormGroup>

      <KrdsFormGroup>
        <KrdsFormLabel for="pg-type">신청 유형 (필수)</KrdsFormLabel>
        <KrdsSelect id="pg-type" v-model="form.type" :options="types" placeholder="선택" :state="errors.type ? 'error' : 'default'" />
        <KrdsFormHint v-if="errors.type" id="pg-type-error" type="error">{{ errors.type }}</KrdsFormHint>
      </KrdsFormGroup>

      <KrdsFormGroup>
        <KrdsFormLabel for="pg-date">희망 처리일</KrdsFormLabel>
        <KrdsDateInput :key="calendarKey" id="pg-date" v-model="form.date" />
      </KrdsFormGroup>

      <KrdsFormGroup>
        <KrdsFormLabel for="pg-apply-content">신청 내용</KrdsFormLabel>
        <KrdsTextarea id="pg-apply-content" v-model="form.content" placeholder="예시 내용을 입력하세요" :maxlength="500" show-count />
      </KrdsFormGroup>

      <fieldset>
        <legend class="pg-legend">수령 방법</legend>
        <KrdsCheckArea>
          <KrdsRadio v-model="form.receive" value="online" name="pg-receive">온라인</KrdsRadio>
          <KrdsRadio v-model="form.receive" value="post" name="pg-receive">우편</KrdsRadio>
          <KrdsRadio v-model="form.receive" value="visit" name="pg-receive">방문</KrdsRadio>
        </KrdsCheckArea>
      </fieldset>

      <div id="pg-files" tabindex="-1" role="group" aria-label="증빙 서류" :aria-describedby="invalidFile ? 'pg-file-error' : undefined">
        <KrdsFileUpload
          id="pg-upload"
          v-model="files"
          title="증빙 서류 (선택)"
          description="PDF, JPG, PNG 파일을 최대 3개까지 첨부할 수 있습니다. 파일당 10MB 이하이며 서버에 전송되지 않습니다."
          accept=".pdf,.jpg,.jpeg,.png"
          :max-files="3"
          :max-file-size="maxFileSize"
        />
        <p v-if="invalidFile" id="pg-file-error" class="pg-error" role="alert">형식이나 용량이 맞지 않는 파일을 삭제해 주세요.</p>
        <p v-if="validCount === 3" role="status">파일을 추가하려면 먼저 첨부한 파일을 삭제하세요.</p>
      </div>

      <KrdsToggleSwitch v-model="form.notify" label="처리 결과 알림 받기" />
      <div class="form-group">
        <KrdsCheckbox
          id="pg-agree"
          v-model="form.agree"
          required
          :aria-invalid="!!errors.agree"
          :aria-describedby="errors.agree ? 'pg-agree-error' : undefined"
        >
          개인정보 수집·이용 동의 (필수)
        </KrdsCheckbox>
        <KrdsFormHint v-if="errors.agree" id="pg-agree-error" type="error">{{ errors.agree }}</KrdsFormHint>
      </div>
      <div class="pg-row">
        <KrdsButton type="button" variant="tertiary" size="large" @click="reset">초기화</KrdsButton>
        <KrdsButton type="submit" variant="primary" size="large">예시 신청하기</KrdsButton>
      </div>
    </form>

    <KrdsModal v-model="done" modal-id="pg-done-modal">
      <template #title>예시 신청 완료</template>
      <p>
        {{ form.name }}님의 입력을 확인했습니다. 첨부 파일은 {{ files.length }}개입니다. 실제 신청이나 정보 전송은 이루어지지 않았습니다.
      </p>
      <template #footer>
        <KrdsButton variant="primary" size="medium" @click="done = false">닫기</KrdsButton>
      </template>
    </KrdsModal>
  </section>
</template>
