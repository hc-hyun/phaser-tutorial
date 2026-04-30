# Step 02: 에셋 로드와 표시

## 이번 단계 목표
Kenney 아틀라스를 `preload()`에서 불러오고, `create()`에서 배경 타일과 오브젝트를 표시합니다.

## 핵심 코드
- `this.load.atlasXML()`: PNG와 XML 아틀라스를 함께 로드합니다.
- `this.add.image(x, y, key, frame)`: 아틀라스의 특정 프레임을 화면에 놓습니다.
- `this.scale.width`, `this.scale.height`: 현재 게임 해상도에 맞춰 배경을 채웁니다.

## 직접 바꿔볼 것
- `ground_01.png`를 `ground_02.png`로 바꿔보세요.
- 플레이어와 상자의 간격을 조절해보세요.

## 다음 단계
플레이어에 물리 바디를 붙이고 키보드로 움직입니다.
