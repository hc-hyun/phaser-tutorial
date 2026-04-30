# Step 03: 입력과 Arcade Physics

## 이번 단계 목표
플레이어를 Arcade Physics 스프라이트로 만들고, 방향키 또는 WASD로 움직입니다.

## 핵심 코드
- `physics.default: 'arcade'`: Arcade Physics를 켭니다.
- `this.physics.add.sprite()`: 물리 바디가 있는 스프라이트를 만듭니다.
- `createCursorKeys()`와 `addKeys('W,A,S,D')`: 이동 입력을 준비합니다.
- `setVelocity()`: 매 프레임 플레이어 속도를 지정합니다.

## 직접 바꿔볼 것
- `PLAYER_SPEED`를 낮추거나 높여보세요.
- `debug: true`로 바디 영역을 확인해보세요.

## 다음 단계
벽과 보석을 추가하고 충돌/수집을 처리합니다.
