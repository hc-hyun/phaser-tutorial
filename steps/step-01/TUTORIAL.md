# Step 01: Phaser 시작

## 이번 단계 목표
Vite 페이지 안에서 Phaser 게임을 만들고, Scene의 `create()`가 호출되는 흐름을 확인합니다.

## 핵심 코드
- `new Phaser.Game(config)`: 게임 인스턴스를 시작합니다.
- `type: Phaser.AUTO`: 가능한 렌더러를 Phaser가 고르게 합니다.
- `scale.mode: Phaser.Scale.FIT`: 정해둔 게임 해상도를 브라우저 화면에 맞춥니다.
- `create()`: 화면에 텍스트를 추가하는 첫 Scene 메서드입니다.

## 직접 바꿔볼 것
- `width`, `height`를 `1280`, `720`으로 바꿔보세요.
- 텍스트의 위치와 색상을 바꿔보세요.

## 다음 단계
이미지 에셋을 로드하고 화면에 배치합니다.
