# 최종본: 탑다운 수집 게임

## 이번 단계 목표
완성된 구조에서 설정, 에셋 로딩, 입력, 물리, UI, 타이머, 카메라를 함께 봅니다.

## 핵심 코드
- `src/main.js`: `new Phaser.Game(config)`를 한 번만 만들고 `GameScene`을 등록합니다.
- `preload()`: Kenney 아틀라스를 `this.load.atlasXML()`로 불러옵니다.
- `create()`: 월드, 벽, 보석, 플레이어, UI, 타이머, 카메라를 준비합니다.
- `update()`: 방향키/WASD를 매 프레임 읽어 플레이어 속도를 바꿉니다.

## 직접 바꿔볼 것
- `ROUND_SECONDS`를 바꿔 제한 시간을 조절해보세요.
- `GEM_POSITIONS`에 좌표를 추가해 보석 수를 늘려보세요.
- `PLAYER_SPEED`를 바꿔 조작감을 비교해보세요.

## 다음 단계
애니메이션, 사운드, 파티클을 추가하면 작은 게임 느낌이 훨씬 살아납니다.
