# Step 05: UI, 타이머, 재시작

## 이번 단계 목표
점수와 남은 시간을 UI로 보여주고, 시간이 끝나거나 보석을 모두 모으면 게임을 종료합니다.

## 핵심 코드
- `this.add.text()`: 점수, 시간, 메시지를 표시합니다.
- `this.time.addEvent()`: 1초마다 남은 시간을 줄입니다.
- `Phaser.Input.Keyboard.JustDown(restartKey)`: R 키를 한 번 눌렀을 때 재시작합니다.
- `this.scene.restart()`: 현재 Scene을 처음부터 다시 실행합니다.

## 직접 바꿔볼 것
- `ROUND_SECONDS`를 바꿔 난이도를 조절해보세요.
- 종료 메시지 문구를 바꿔보세요.

## 다음 단계
큰 월드를 만들고 카메라가 플레이어를 따라가게 합니다.
