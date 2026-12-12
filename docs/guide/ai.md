---
title: AI 도구용 문서와 개발 지침
description: 'KRDS Vue의 AI 개발 지침, llms.txt 문서 목차, 예제와 API를 담은 llms-full.txt 및 문서별 원문 링크를 안내합니다.'
---

# AI로 개발하기

Claude Code, Cursor, GitHub Copilot 같은 AI 코딩 도구가 KRDS Vue를 올바르게 쓰도록 지침 파일과 AI용 문서를 제공합니다. AI가 문서에 없는 속성을 지어내거나 KRDS 구조를 벗어난 마크업을 만드는 일을 줄일 수 있습니다.

## 지침 파일

AI가 KRDS Vue로 화면을 만들 때 따를 규칙을 지침 파일로 정리했습니다.

- 설치와 설정 (스타일, 전역 등록, 전역 타입, Nuxt)
- 공공 누리집 페이지 레이아웃 (헤더, 메인 메뉴, 사이드 메뉴, 푸터, 운영기관 식별자)
- 폼 구성과 `v-model` 사용법
- 자주 쓰는 컴포넌트의 핵심 속성
- 직접 쓰는 CSS의 디자인 토큰 (색·간격·모서리·글자)
- 접근성, 화면 모드(고대비), 하지 말 것

## 도구별 규칙 파일

쓰는 도구의 파일 이름을 누르면 그 이름으로 내려받습니다. 표의 위치에 두면 도구가 지침을 읽습니다.

| 도구                             | 규칙 파일                                                                                  | 두는 위치          |
| -------------------------------- | ------------------------------------------------------------------------------------------ | ------------------ |
| Claude Code                      | <a href="/ai/guidelines.md" download="CLAUDE.md">CLAUDE.md</a>                             | 프로젝트 루트      |
| Cursor                           | <a href="/ai/krds-vue.mdc" download="krds-vue.mdc">krds-vue.mdc</a>                        | `.cursor/rules/`   |
| GitHub Copilot (VS Code, GitHub) | <a href="/ai/guidelines.md" download="copilot-instructions.md">copilot-instructions.md</a> | `.github/`         |
| Codex 등 `AGENTS.md`를 읽는 도구 | <a href="/ai/guidelines.md" download="AGENTS.md">AGENTS.md</a>                             | 프로젝트 루트      |
| Gemini CLI                       | <a href="/ai/guidelines.md" download="GEMINI.md">GEMINI.md</a>                             | 프로젝트 루트      |
| Windsurf                         | <a href="/ai/guidelines.md" download="krds-vue.md">krds-vue.md</a>                         | `.windsurf/rules/` |

- 같은 이름의 파일이 이미 있으면 덮어쓰지 말고 내용을 덧붙이세요.
- Cursor 파일에는 늘 적용되도록 `alwaysApply: true` 설정이 들어 있습니다.
- 명령줄에서 받을 수도 있습니다: `curl -fsSL https://krds.initializer.org/ai/guidelines.md -o AGENTS.md`

## AI용 문서 (llms.txt)

[llms.txt](https://llmstxt.org/) 형식으로 문서를 제공합니다. AI 도구에 주소를 알려 주거나 내려받아 맥락으로 넣으세요.

- <a href="/llms.txt" target="_blank" rel="noopener">llms.txt</a>: 가이드와 컴포넌트 문서 목차, 문서마다 한 줄 설명
- <a href="/llms-full.txt" target="_blank" rel="noopener">llms-full.txt</a>: 가이드와 모든 컴포넌트 문서를 한 파일로 (예제 코드와 Props·Events·Slots 표 포함)

전체 문서에는 [자주 묻는 질문](/guide/faq)과 각 문서의 원문 URL도 포함됩니다. 답변의 근거를 확인하거나 공유할 때는 해당 원문 페이지를 참고하세요. 이 파일들은 AI 도구에 문맥을 전달하기 위한 보조 자료이며, 검색 노출이나 AI 답변 인용을 보장하지 않습니다.

## 한 문서의 코드와 API만 전달하려면 어떻게 하나요? {#single-document}

<a href="/ai/components/button.md" download>버튼 Markdown</a>처럼 문서 경로 앞에 `/ai`를 붙이고 `.md`를 덧붙이면 해당 문서의 패키지 버전과 원문, 예제를 함께 받을 수 있습니다. 가이드도 <a href="/ai/guide/application.md" download>신청서 Markdown</a>처럼 제공합니다.

[문서 목차](/llms.txt)에서 필요한 Markdown 파일을 고르세요. API 표에서 항목 이름 옆의 링크를 누르면 그 행의 주소가 복사됩니다. 답변을 검토할 때 같은 버전의 원문과 대조하세요.

## 답변의 근거는 어디에서 확인하나요? {#verify-sources}

목차와 전체 문서에서 컴포넌트 이름 옆의 링크를 따라가면 해당 질문과 답변을 바로 볼 수 있습니다. 예를 들어 파일 업로드의 [사용 질문](/components/file-upload#usage-tip)에서 첨부 완료 기준을, [구현 답변](/components/file-upload#implementation)에서 파일 상태를 다루는 방법을 확인하세요. 지원하는 속성과 이벤트는 [API](/components/file-upload?tab=api)에서 확인할 수 있습니다.

## 프롬프트 예시

```text
KRDS Vue(@krds.ui/vue)로 민원 신청 페이지를 만들어 줘.
https://krds.initializer.org/ai/guidelines.md 지침을 따르고,
컴포넌트 속성·이벤트·슬롯은 https://krds.initializer.org/llms-full.txt 에서 확인해.
```

지침을 그대로 담은 실행 가능한 예제는 저장소의 [`examples/vite`](https://github.com/Initializer-org/krds-vue/tree/main/examples/vite)에서 볼 수 있습니다.
