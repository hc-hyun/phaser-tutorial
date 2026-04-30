# Step 06: 카메라와 최종 정리

## 이번 단계 목표
캔버스보다 큰 월드를 만들고, 카메라가 플레이어를 따라가도록 구성합니다.

## 핵심 코드
- `this.physics.world.setBounds()`: 물리 월드 크기를 지정합니다.
- `camera.setBounds()`: 카메라가 볼 수 있는 월드 범위를 제한합니다.
- `camera.startFollow(player)`: 카메라가 플레이어를 따라갑니다.
- `setScrollFactor(0)`: UI가 카메라 이동에 끌려가지 않게 고정합니다.

## 직접 바꿔볼 것
- `WORLD_WIDTH`, `WORLD_HEIGHT`를 키워보세요.
- `camera.startFollow()`의 lerp 값을 바꿔 카메라 부드러움을 비교해보세요.

## 다음 단계
루트 최종본에서 코드를 더 정리하고 사운드/파티클을 붙여보세요.
