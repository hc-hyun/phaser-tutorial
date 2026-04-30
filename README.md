# Phaser 4 탑다운 수집 튜토리얼

Phaser 4.1.0과 Vite, 순수 JavaScript로 만드는 탑다운 수집 미니게임 튜토리얼입니다. 플레이어를 움직여 보석을 모으고, 제한 시간 안에 점수를 얻는 작은 게임을 단계별로 완성합니다.

## 실행

```bash
npm install
npm run dev
```

브라우저에서 표시되는 Vite 주소로 접속하면 최종 완성본이 실행됩니다. 단계별 예제는 아래 주소로 열 수 있습니다.

- `/steps/step-01/`
- `/steps/step-02/`
- `/steps/step-03/`
- `/steps/step-04/`
- `/steps/step-05/`
- `/steps/step-06/`

## 조작

- 이동: 방향키 또는 WASD
- 다시 시작: R
- 인게임 튜토리얼 열기/닫기: H

## 단계별 학습 흐름

1. `step-01`: Phaser 게임 인스턴스, `GameConfig`, Scene 라이프사이클
2. `step-02`: `preload()`에서 이미지 아틀라스 로드, 배경과 오브젝트 표시
3. `step-03`: Arcade Physics, 키보드 입력, 월드 경계
4. `step-04`: 정적 장애물, 보석 그룹, `overlap` 수집 처리
5. `step-05`: 점수/시간 UI, 타이머, 게임 종료와 재시작
6. `step-06`: 카메라 follow, 화면 효과, 최종 정리

각 단계 폴더에는 `TUTORIAL.md`가 있고, 게임 화면에서도 `H` 키로 같은 내용을 볼 수 있습니다. 최종본 문서는 루트 `TUTORIAL.md`에 있습니다.

## 사용한 스킬 주제

- Game Setup and Config: Phaser 게임 설정과 Scale Manager
- Scenes: `preload`, `create`, `update` 흐름
- Loading Assets: Kenney PNG/XML 아틀라스 로딩
- Sprites and Images: 이미지/스프라이트 배치
- Input Keyboard Mouse Touch: 방향키와 WASD 입력
- Physics Arcade: 충돌, overlap, 정적 그룹
- Text and BitmapText: 점수와 시간 UI
- Time and Timers: 제한 시간 타이머
- Cameras: 월드 bounds, follow, flash, shake

## 에셋 출처

에셋은 Kenney의 CC0 자료를 사용했습니다. 자세한 출처는 `public/assets/ATTRIBUTION.md`를 확인하세요.

## 다음 학습 아이디어

- `animations` 스킬로 플레이어 걷기 애니메이션 추가
- `audio-and-sound` 스킬로 수집음과 배경 음악 추가
- `particles` 스킬로 보석 수집 효과 추가
- `tilemaps` 스킬로 Tiled 맵 데이터에서 월드 만들기
