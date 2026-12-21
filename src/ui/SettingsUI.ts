import type { GameAction, QualityLevel, Settings, SettingsData } from '../core/Settings';
import { t } from '../i18n';
import { button, el, keyLabel } from './dom';
import type { Screen } from './UIManager';

const ACTION_LABELS: Record<GameAction, string> = {
  forward: 'action.forward', back: 'action.back', left: 'action.left', right: 'action.right',
  run: 'action.run', crouch: 'action.crouch', interact: 'action.interact', flashlight: 'action.flashlight',
  inventory: 'action.inventory', journal: 'action.journal', pause: 'action.pause',
};

export class SettingsUI implements Screen {
  readonly root: HTMLElement;
  private body: HTMLElement;
  private title: HTMLElement;
  private restoreButton: HTMLButtonElement;
  private backButton: HTMLButtonElement;
  private listening: { action: GameAction; element: HTMLButtonElement } | null = null;

  constructor(
    private settings: Settings,
    onBack: () => void,
    private playSound: (name: string) => void,
  ) {
    this.root = el('div', 'screen overlay-screen');
    const panel = el('div', 'panel');
    this.body = el('div', 'panel-body');
    this.title = el('h2', 'panel-title', t('settings.title'));
    this.restoreButton = button('text-button', t('settings.restore'), () => {
          this.settings.reset();
          this.playSound('ui:select');
          this.render();
        });
    this.backButton = button('text-button', t('settings.back'), onBack);
    panel.append(
      el('div', 'panel-header', [this.title]),
      this.body,
      el('div', 'panel-footer', [this.restoreButton, this.backButton]),
    );
    this.root.append(panel);
    this.render();
  }

  refreshLanguage(): void {
    this.title.textContent = t('settings.title');
    this.restoreButton.textContent = t('settings.restore');
    this.backButton.textContent = t('settings.back');
    this.render();
  }

  onKey(code: string, event: KeyboardEvent): boolean {
    if (!this.listening) return false;
    event.preventDefault();
    if (code !== 'Escape') this.bind(this.listening.action, code);
    this.listening = null;
    this.render();
    return true;
  }

  /** Assigns a key, swapping with whatever action held it, so no action is left without one. */
  private bind(action: GameAction, code: string): void {
    const bindings = { ...this.settings.data.bindings };
    const previous = bindings[action];
    for (const other of Object.keys(bindings) as GameAction[]) {
      if (other !== action && bindings[other] === code) bindings[other] = previous;
    }
    bindings[action] = code;
    this.settings.update({ bindings });
    this.playSound('ui:select');
  }

  private slider(label: string, key: keyof SettingsData, min: number, max: number, step: number, format: (value: number) => string): HTMLElement {
    const value = this.settings.data[key] as number;
    const input = el('input', '', undefined, { type: 'range', min, max, step, value, 'aria-label': label });
    const readout = el('span', 'setting-value', format(value));
    input.addEventListener('input', () => {
      const next = Number(input.value);
      readout.textContent = format(next);
      this.settings.update({ [key]: next } as Partial<SettingsData>);
    });
    return el('div', 'setting-row', [el('span', '', label), el('div', 'setting-control', [input, readout])]);
  }

  private toggle(label: string, key: 'invertY' | 'cinematicCameras'): HTMLElement {
    const value = this.settings.data[key];
    const segment = el('div', 'segmented', [
      this.segmentButton(t('settings.off'), !value, () => this.settings.update({ [key]: false } as Partial<SettingsData>)),
      this.segmentButton(t('settings.on'), value, () => this.settings.update({ [key]: true } as Partial<SettingsData>)),
    ]);
    return el('div', 'setting-row', [el('span', '', label), el('div', 'setting-control', [segment])]);
  }

  private segmentButton(text: string, active: boolean, onClick: () => void): HTMLButtonElement {
    const element = el('button', active ? 'active' : '', text, { type: 'button' });
    element.addEventListener('click', () => {
      onClick();
      this.playSound('ui:select');
      this.render();
    });
    return element;
  }

  private render(): void {
    const percent = (value: number) => `${Math.round(value * 100)}`;
    const data = this.settings.data;

    const qualityRow = el('div', 'setting-row', [
      el('span', '', t('settings.quality')),
      el('div', 'setting-control', [
        el(
          'div',
          'segmented',
          (['low', 'medium', 'high'] as QualityLevel[]).map((level) =>
            this.segmentButton(t(`settings.quality.${level}`), data.quality === level, () => this.settings.update({ quality: level })),
          ),
        ),
      ]),
    ]);

    const fullscreen = el('div', 'setting-row', [
      el('span', '', t('settings.fullscreen')),
      el('div', 'setting-control', [
        el('div', 'segmented', [
          this.segmentButton(t('settings.off'), !document.fullscreenElement, () => {
            if (document.fullscreenElement) void document.exitFullscreen();
          }),
          this.segmentButton(t('settings.on'), Boolean(document.fullscreenElement), () => {
            void document.documentElement.requestFullscreen?.().catch(() => {});
          }),
        ]),
      ]),
    ]);

    const bindings = (Object.keys(ACTION_LABELS) as GameAction[]).map((action) => {
      const bindButton = el('button', 'bind-button', keyLabel(data.bindings[action]), { type: 'button' });
      bindButton.addEventListener('click', () => {
        this.listening = { action, element: bindButton };
        bindButton.textContent = t('settings.pressKey');
        bindButton.classList.add('listening');
      });
      return el('div', 'setting-row', [el('span', '', t(ACTION_LABELS[action])), el('div', 'setting-control', [bindButton])]);
    });

    const language = el('div', 'setting-row', [
      el('span', '', t('language.title')) ,
      el('div', 'setting-control', [el('div', 'segmented', [
        this.segmentButton(t('language.id'), data.language === 'id', () => this.settings.update({ language: 'id' })),
        this.segmentButton(t('language.en'), data.language === 'en', () => this.settings.update({ language: 'en' })),
      ])]),
    ]);

    this.body.replaceChildren(
      el('div', 'settings-group', [el('span', 'label', t('language.title')), language]),
      el('div', 'settings-group', [
        el('span', 'label', t('settings.display')),
        el('div', 'setting-row', [
          el('span', '', t('settings.cameraView')),
          el('div', 'setting-control', [el('div', 'segmented', [
            this.segmentButton(t('settings.firstPerson'), data.cameraViewMode === 'firstPerson', () => this.settings.update({ cameraViewMode: 'firstPerson' })),
            this.segmentButton(t('settings.thirdPerson'), data.cameraViewMode === 'thirdPerson', () => this.settings.update({ cameraViewMode: 'thirdPerson' })),
          ])]),
        ]),
        this.slider(t('settings.brightness'), 'brightness', 0.5, 2, 0.05, percent),
        qualityRow,
        this.slider(t('settings.scale'), 'renderScale', 0.5, 1, 0.05, percent),
        this.slider(t('settings.fov'), 'fov', 50, 85, 1, (value) => `${Math.round(value)}`),
        this.toggle(t('settings.cinematic'), 'cinematicCameras'),
        fullscreen,
      ]),
      el('div', 'settings-group', [
        el('span', 'label', t('settings.sound')),
        this.slider(t('settings.master'), 'masterVolume', 0, 1, 0.01, percent),
        this.slider(t('settings.music'), 'musicVolume', 0, 1, 0.01, percent),
        this.slider(t('settings.effects'), 'sfxVolume', 0, 1, 0.01, percent),
        this.slider(t('settings.ambient'), 'ambientVolume', 0, 1, 0.01, percent),
      ]),
      el('div', 'settings-group', [
        el('span', 'label', t('settings.controls')),
        this.slider(t('settings.sensitivity'), 'mouseSensitivity', 0.2, 3, 0.05, (value) => value.toFixed(2)),
        this.toggle(t('settings.invert'), 'invertY'),
        ...bindings,
      ]),
    );
  }
}
