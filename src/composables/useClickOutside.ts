import { type Ref, onMounted, onBeforeUnmount } from 'vue'

/**
 * 외부 클릭 감지 컴포저블
 * @param targetRef 감지 대상 요소 ref
 * @param callback 외부 클릭 시 실행할 콜백
 * @param ignore 클릭을 무시할 선택자
 */
export function useClickOutside(targetRef: Ref<HTMLElement | undefined>, callback: () => void, ignore: string) {
  const handleClick = (event: Event) => {
    const target = event.target as HTMLElement
    if (!targetRef.value?.contains(target) && !target.closest(ignore)) callback()
  }

  onMounted(() => document.addEventListener('click', handleClick))
  onBeforeUnmount(() => document.removeEventListener('click', handleClick))
}
