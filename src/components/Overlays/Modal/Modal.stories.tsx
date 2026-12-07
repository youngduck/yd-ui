import { Meta, StoryObj } from '@storybook/react'
import { OverlayProvider } from '../OverlayProvider'
import { useOverlay } from '../useOverlay'
import { ModalHeader } from './ModalHeader'
import { ModalFooter } from './ModalFooter'
import { Button } from '../../Button/Button'
import { copyCodeToClipboard } from '../../../storybook/utils'

const copyCode = (type: 'static' | 'function', size: string = 'md') => {
  const codes: Record<string, string> = {
    static: `import { useOverlay } from '@youngduck/yd-ui/Overlays';\nimport { Button } from '@youngduck/yd-ui';\n\nfunction Example() {\n  const { modalOpen } = useOverlay();\n\n  return (\n    <Button\n      onClick={() =>\n        modalOpen({\n          config: { size: '${size}' },\n          content: (\n            <div>\n              <h2>모달 제목</h2>\n              <p>모달 내용</p>\n            </div>\n          ),\n        })\n      }\n    >\n      모달 열기\n    </Button>\n  );\n}`,
    function: `import { useOverlay } from '@youngduck/yd-ui/Overlays';\nimport { Button } from '@youngduck/yd-ui';\n\nfunction Example() {\n  const { modalOpen } = useOverlay();\n\n  return (\n    <Button\n      onClick={() =>\n        modalOpen({\n          config: { size: '${size}' },\n          content: (onClose) => (\n            <div>\n              <h2>모달 제목</h2>\n              <p>onClose 콜백으로 내부에서 닫기 가능</p>\n              <Button onClick={onClose}>닫기</Button>\n            </div>\n          ),\n        })\n      }\n    >\n      모달 열기\n    </Button>\n  );\n}`,
  }
  copyCodeToClipboard(codes[type])
}

// useOverlay는 OverlayProvider 내부에서만 사용 가능하므로 별도 컴포넌트 필요
const ModalPlayground = () => {
  const { modalOpen } = useOverlay()

  return (
    <div className="flex h-[500px] w-[800px] items-center justify-center">
      <Button
        size="lg"
        variant="fill"
        color="primary"
        onClick={() =>
          modalOpen({
            config: {
              size: 'sm',
              title: '모달 제목',
              footer: onClose => (
                <Button size="full" variant="outlined" color="primary" onClick={onClose}>
                  닫기
                </Button>
              ),
            },
            content: <p className="text-yds-b2 text-gray-300">배경 클릭, ESC 키, 닫기 버튼으로 닫을 수 있습니다.</p>,
          })
        }
      >
        모달 열기
      </Button>
    </div>
  )
}

const meta: Meta = {
  title: 'Components/Overlay/Modal',
  component: ModalPlayground,
  decorators: [
    Story => (
      <OverlayProvider>
        <Story />
      </OverlayProvider>
    ),
  ],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
YD-UI 디자인 시스템의 모달 컴포넌트입니다.

## 주요 특징
- Context 기반 오버레이 관리 (OverlayProvider + useOverlay)
- 명령형 API로 모달 열기/닫기 (\`modalOpen\`, \`modalClose\`)
- 정적 content와 함수형 content(onClose 콜백) 모두 지원
- 배경 클릭 또는 ESC 키로 닫기 지원
- 포커스 트랩 (Tab 키가 모달 내부에서만 순환)
- 닫힐 때 이전 포커스 위치로 자동 복귀
- sm / md / lg / xl 사이즈 지원

## 사용 가이드
- 앱 최상단에 \`<OverlayProvider>\`를 감싸야 합니다.
- \`useOverlay()\` 훅으로 \`modalOpen\`을 호출하여 모달을 엽니다.
- content에 함수를 전달하면 \`onClose\` 콜백을 받아 내부에서 닫기 처리가 가능합니다.
        `,
      },
    },
  },
  tags: ['autodocs'],
}

export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => <ModalPlayground />,
}

export const Examples = {
  parameters: {
    layout: 'fullscreen',
    docs: {
      disable: true,
    },
  },
  render: () => {
    return (
      <div className="bg-background-primary min-h-screen p-8">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-yds-h1 mb-2 text-white">Modal Examples</h1>
          <p className="text-yds-b2 mb-8 text-gray-300">
            각 예시의 &quot;소스코드 복사하기&quot; 버튼을 클릭하면 사용 코드가 클립보드에 복사됩니다.
          </p>

          {/* 사이즈별 모달 */}
          <div className="bg-background-secondary mb-8 rounded-lg p-8">
            <h2 className="text-yds-s1 mb-4 text-white">Modal Sizes (사이즈 변형)</h2>
            <p className="text-yds-c1m mb-6 text-gray-300">
              config.size prop으로 sm / md / lg / xl 사이즈를 선택할 수 있습니다.
            </p>
            <ModalSizesDemo />
          </div>

          {/* 함수형 content */}
          <div className="bg-background-secondary mb-8 rounded-lg p-8">
            <h2 className="text-yds-s1 mb-4 text-white">함수형 Content (onClose 콜백)</h2>
            <p className="text-yds-c1m mb-6 text-gray-300">
              content에 함수를 전달하면 onClose 콜백을 받아 내부 버튼으로 닫기 처리가 가능합니다.
            </p>
            <ModalFunctionDemo />
          </div>

          {/* 고정 헤더/푸터 */}
          <div className="bg-background-secondary mb-8 rounded-lg p-8">
            <h2 className="text-yds-s1 mb-4 text-white">고정 헤더 / 푸터 (Sticky Header & Footer)</h2>
            <p className="text-yds-c1m mb-6 text-gray-300">
              config에 title / footer를 넘기거나, 본문 컴포넌트 내부에서 ModalHeader / ModalFooter 슬롯 컴포넌트를
              선언하면 제목은 상단, 버튼은 하단에 고정되고 가운데 본문만 스크롤됩니다.
            </p>
            <div className="flex flex-wrap gap-4">
              <ModalStickyDemo />
              <ModalSlotDemo />
            </div>
          </div>
        </div>
      </div>
    )
  },
}

/** 슬롯 컴포넌트(ModalHeader / ModalFooter) 기반 고정 헤더·푸터 데모 */
const ModalSlotDemo = () => {
  const { modalOpen } = useOverlay()

  return (
    <Button
      size="lg"
      variant="outlined"
      color="primary"
      onClick={() =>
        modalOpen({
          config: { size: 'md' },
          content: onClose => (
            <div className="flex flex-col gap-4">
              <ModalHeader>슬롯 고정 제목 영역</ModalHeader>
              {Array.from({ length: 20 }, (_, i) => (
                <p key={i} className="text-yds-b2 text-gray-300">
                  {i + 1}. ModalHeader / ModalFooter는 Context Portal로 헤더·푸터 슬롯에 자동 배치됩니다.
                </p>
              ))}
              <ModalFooter>
                <div className="flex gap-2">
                  <Button size="full" variant="outlined" color="primary" onClick={onClose}>
                    취소
                  </Button>
                  <Button size="full" variant="fill" color="primary" onClick={onClose}>
                    저장
                  </Button>
                </div>
              </ModalFooter>
            </div>
          ),
        })
      }
    >
      슬롯 컴포넌트 모달 열기
    </Button>
  )
}

/** 고정 헤더/푸터 데모 (긴 본문 스크롤) */
const ModalStickyDemo = () => {
  const { modalOpen } = useOverlay()

  return (
    <Button
      size="lg"
      variant="fill"
      color="primary"
      onClick={() =>
        modalOpen({
          config: {
            size: 'md',
            title: '고정 제목 영역',
            footer: onClose => (
              <div className="flex gap-2">
                <Button size="full" variant="outlined" color="primary" onClick={onClose}>
                  닫기
                </Button>
                <Button size="full" variant="fill" color="primary" onClick={onClose}>
                  확인
                </Button>
              </div>
            ),
          },
          content: (
            <div className="flex flex-col gap-4">
              {Array.from({ length: 30 }, (_, i) => (
                <p key={i} className="text-yds-b2 text-gray-300">
                  {i + 1}. 본문이 길어져도 위 제목과 아래 버튼은 고정된 채 이 영역만 스크롤됩니다.
                </p>
              ))}
            </div>
          ),
        })
      }
    >
      긴 본문 모달 열기
    </Button>
  )
}

/** 사이즈별 모달 데모 */
const ModalSizesDemo = () => {
  const { modalOpen } = useOverlay()

  return (
    <div className="flex flex-col gap-4">
      {(['sm', 'md', 'lg', 'xl'] as const).map(size => (
        <div key={size} className="flex items-center gap-4">
          <Button
            size="lg"
            variant="fill"
            color="primary"
            onClick={() =>
              modalOpen({
                config: { size },
                content: (
                  <div className="flex flex-col gap-4 p-4">
                    <h2 className="text-yds-s1 text-white">모달 사이즈: {size}</h2>
                    <p className="text-yds-b2 text-gray-300">사이즈: {size} — 배경을 클릭하면 닫힙니다.</p>
                  </div>
                ),
              })
            }
          >
            모달 사이즈: {size}
          </Button>
          <Button size="lg" variant="outlined" color="primary" onClick={() => copyCode('static', size)}>
            소스코드 복사하기
          </Button>
        </div>
      ))}
    </div>
  )
}

/** 함수형 content 데모 */
const ModalFunctionDemo = () => {
  const { modalOpen } = useOverlay()

  return (
    <div className="flex items-center gap-4">
      <Button
        size="lg"
        variant="outlined"
        color="primary"
        onClick={() =>
          modalOpen({
            config: { size: 'md' },
            content: onClose => (
              <div className="flex flex-col gap-4 p-4">
                <h2 className="text-yds-s1 text-white">함수형 모달</h2>
                <p className="text-yds-b2 text-gray-300">onClose 콜백을 받아서 내부 버튼으로 닫을 수 있습니다.</p>
                <div className="flex justify-end gap-2">
                  <Button size="lg" variant="outlined" color="primary" onClick={onClose}>
                    닫기
                  </Button>
                  <Button
                    size="lg"
                    variant="fill"
                    color="primary"
                    onClick={() => {
                      onClose()
                    }}
                  >
                    확인
                  </Button>
                </div>
              </div>
            ),
          })
        }
      >
        모달 열기
      </Button>
      <Button size="lg" variant="outlined" color="primary" onClick={() => copyCode('function')}>
        소스코드 복사하기
      </Button>
    </div>
  )
}
