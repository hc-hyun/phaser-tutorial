const PANEL_DEPTH = 1000;

export function createTutorialOverlay(scene, markdown) {
  const width = scene.scale.width;
  const height = scene.scale.height;
  const panelWidth = Math.min(width - 64, 820);
  const panelHeight = Math.min(height - 64, 460);
  const x = width / 2;
  const y = height / 2;

  const backdrop = scene.add.rectangle(0, 0, width, height, 0x020617, 0.58)
    .setOrigin(0)
    .setScrollFactor(0)
    .setDepth(PANEL_DEPTH)
    .setVisible(false);

  const panel = scene.add.rectangle(x, y, panelWidth, panelHeight, 0x111827, 0.96)
    .setStrokeStyle(2, 0x38bdf8, 0.9)
    .setScrollFactor(0)
    .setDepth(PANEL_DEPTH + 1)
    .setVisible(false);

  const title = scene.add.text(x - panelWidth / 2 + 24, y - panelHeight / 2 + 20, '튜토리얼', {
    fontFamily: 'Arial, sans-serif',
    fontSize: '24px',
    color: '#e0f2fe',
    fontStyle: 'bold'
  })
    .setScrollFactor(0)
    .setDepth(PANEL_DEPTH + 2)
    .setVisible(false);

  const body = scene.add.text(x - panelWidth / 2 + 24, y - panelHeight / 2 + 62, markdown.trim(), {
    fontFamily: 'Arial, sans-serif',
    fontSize: '17px',
    color: '#f8fafc',
    lineSpacing: 5,
    wordWrap: { width: panelWidth - 48, useAdvancedWrap: true }
  })
    .setScrollFactor(0)
    .setDepth(PANEL_DEPTH + 2)
    .setVisible(false);

  const footer = scene.add.text(x + panelWidth / 2 - 24, y + panelHeight / 2 - 28, 'H: 닫기/열기', {
    fontFamily: 'Arial, sans-serif',
    fontSize: '16px',
    color: '#bae6fd'
  })
    .setOrigin(1, 0.5)
    .setScrollFactor(0)
    .setDepth(PANEL_DEPTH + 2)
    .setVisible(false);

  const parts = [backdrop, panel, title, body, footer];
  let visible = false;

  function setVisible(nextVisible) {
    visible = nextVisible;
    parts.forEach((part) => part.setVisible(visible));
  }

  scene.input.keyboard.on('keydown-H', () => {
    setVisible(!visible);
  });

  scene.add.text(width - 18, 16, 'H: 튜토리얼', {
    fontFamily: 'Arial, sans-serif',
    fontSize: '18px',
    color: '#e0f2fe',
    stroke: '#0f172a',
    strokeThickness: 4
  })
    .setOrigin(1, 0)
    .setScrollFactor(0)
    .setDepth(PANEL_DEPTH - 1);

  return {
    show: () => setVisible(true),
    hide: () => setVisible(false),
    toggle: () => setVisible(!visible)
  };
}
