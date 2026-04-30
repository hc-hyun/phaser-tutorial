# Step 04: 충돌과 수집

## 이번 단계 목표
벽은 통과하지 못하게 만들고, 보석은 닿으면 사라지며 점수가 오르게 합니다.

## 핵심 코드
- `this.physics.add.staticGroup()`: 움직이지 않는 벽과 보석 그룹을 만듭니다.
- `this.physics.add.collider(player, walls)`: 플레이어와 벽 충돌을 유지합니다.
- `this.physics.add.overlap(player, gems, collectGem)`: 보석과 겹칠 때 콜백을 실행합니다.
- `disableBody(true, true)`: 보석의 물리 바디와 표시를 함께 끕니다.

## 직접 바꿔볼 것
- `GEM_POSITIONS`에 좌표를 추가해보세요.
- 점수 증가량을 `10`에서 다른 값으로 바꿔보세요.

## 다음 단계
시간 제한과 게임 종료/재시작 흐름을 추가합니다.
