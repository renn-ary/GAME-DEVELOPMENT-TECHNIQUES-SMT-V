// What's on screen during play. It stays deliberately sparse: most of it fades away
// when it isn't telling the player anything new.

import { InteractionPrompt } from '../interaction/InteractionPrompt';
import { el, keyLabel } from './dom';
import type { SettingsData } from '../core/Settings';
import { hasTranslation, t, type TranslationParams } from '../i18n';

const OBJECTIVE_SHOW_TIME = 7;
const CONTROLS_SHOW_TIME = 16;

interface SubtitleEntry {
  key?: string;
  params?: TranslationParams;
  text: string;
  hold: number;
}

export class HUD {
  readonly root: HTMLElement;
  readonly prompt = new InteractionPrompt();
  private objective = el('div', 'hud-objective');
  private objectiveLabel = el('div', 'label', t('hud.objective'));
  private torchLabel = el('span', 'label', t('hud.torch'));
  private noiseLabel = el('span', 'label', t('hud.noise'));
  private objectiveText = el('div', 'hud-objective-text');
  private subtitle = el('div', 'hud-subtitle');
  private toasts = el('div', 'hud-toast');
  private status = el('div', 'hud-status');
  private batteryFill = el('div');
  private noiseBar = el('div', 'hud-bar hud-noise-bar');
  private noiseFill = el('div');
  private saveIndicator = el('div', 'hud-save', [el('i'), t('hud.saving')]);
  private dot = el('div', 'hud-dot');
  private controls = el('div', 'hud-controls');
  private mouseHint = el('div', 'hud-mouse-hint', t('hud.look'));
  private objectiveTimer = 0;
  private subtitleQueue: SubtitleEntry[] = [];
  private activeSubtitle: SubtitleEntry | null = null;
  private subtitleTimer = 0;
  private saveTimer = 0;
  private statusTimer = 0;
  private controlsTimer = 0;
  private lastSettings: SettingsData | null = null;
  private hushing = false;

  constructor() {
    this.root = el('div', 'hud');
    this.objective.append(this.objectiveLabel, this.objectiveText);
    this.objective.style.opacity = '0';
    this.subtitle.style.opacity = '0';
    this.saveIndicator.style.opacity = '0';
    this.controls.style.opacity = '0';
    const batteryBar = el('div', 'hud-bar');
    batteryBar.append(this.batteryFill);
    this.noiseBar.append(this.noiseFill);
    this.status.append(
      el('div', 'hud-meter', [this.torchLabel, batteryBar]),
      el('div', 'hud-meter', [this.noiseLabel, this.noiseBar]),
    );
    this.status.style.opacity = '0';
    this.mouseHint.style.opacity = '0';
    this.root.append(this.objective, this.status, this.subtitle, this.toasts, this.saveIndicator, this.dot, this.controls, this.mouseHint, this.prompt.root);
    this.root.style.display = 'none';
  }

  refreshLanguage(): void {
    this.objectiveLabel.textContent = t('hud.objective');
    this.torchLabel.textContent = t('hud.torch');
    this.noiseLabel.textContent = t('hud.noise');
    if (this.saveIndicator.lastChild) this.saveIndicator.lastChild.textContent = t('hud.saving');
    this.mouseHint.textContent = t('hud.look');
    if (this.activeSubtitle) {
      this.subtitle.textContent = this.resolveSubtitle(this.activeSubtitle);
    }
    if (this.controlsTimer > 0 && this.lastSettings) {
      this.renderControls(this.lastSettings);
    }
  }

  setVisible(visible: boolean): void {
    this.root.style.display = visible ? 'block' : 'none';
    if (!visible) this.clearSubtitles();
  }

  /** Shown when the browser has released the mouse, as it does after Escape. */
  setMouseHint(visible: boolean): void {
    this.mouseHint.style.opacity = visible ? '1' : '0';
  }

  setCovered(covered: boolean): void {
    this.root.classList.toggle('covered', covered);
  }

  setObjective(text: string, flash = true): void {
    this.objectiveText.textContent = text;
    if (flash) {
      this.objectiveTimer = OBJECTIVE_SHOW_TIME;
      this.objective.style.opacity = '1';
    }
  }

  /** Puts the current objective back on screen for a moment, without changing it. */
  showObjective(): void {
    this.objectiveTimer = OBJECTIVE_SHOW_TIME;
    this.objective.style.opacity = '1';
  }

  showControls(settings: SettingsData): void {
    this.lastSettings = settings;
    this.renderControls(settings);
    this.controls.style.opacity = '1';
    this.controlsTimer = CONTROLS_SHOW_TIME;
  }

  private renderControls(settings: SettingsData): void {
    const bindings = settings.bindings;
    const hint = (code: string, label: string) => el('span', '', [el('span', 'keycap', keyLabel(code)), label]);
    this.controls.replaceChildren(
      hint(`${bindings.forward}`, t('hud.move')),
      hint(bindings.run, t('action.run')),
      hint(bindings.crouch, t('action.crouch')),
      hint(bindings.interact, t('hud.use')),
      hint(bindings.flashlight, t('hud.torch')),
      hint(bindings.inventory, t('hud.bag')),
      hint(bindings.journal, t('action.journal')),
    );
  }

  private resolveSubtitle(entry: SubtitleEntry): string {
    return entry.key ? t(entry.key, entry.params, entry.text) : entry.text;
  }

  say(textOrKey: string, hold = 0, params?: TranslationParams): void {
    const isKey = hasTranslation(textOrKey, 'id') || hasTranslation(textOrKey, 'en');
    const resolved = isKey ? t(textOrKey, params, textOrKey) : textOrKey;
    // Text is held long enough to be read at a comfortable pace, unless told otherwise.
    const duration = hold > 0 ? hold : Math.max(2.8, resolved.length * 0.058);
    this.subtitleQueue.push({
      key: isKey ? textOrKey : undefined,
      params,
      text: resolved,
      hold: duration,
    });
    if (this.subtitleTimer <= 0) this.nextSubtitle();
  }

  private nextSubtitle(): void {
    const next = this.subtitleQueue.shift();
    if (!next) {
      this.activeSubtitle = null;
      this.subtitle.style.opacity = '0';
      return;
    }
    this.activeSubtitle = next;
    this.subtitle.textContent = this.resolveSubtitle(next);
    this.subtitle.style.opacity = '1';
    this.subtitleTimer = next.hold;
  }

  clearSubtitles(): void {
    this.subtitleQueue = [];
    this.activeSubtitle = null;
    this.subtitleTimer = 0;
    this.subtitle.style.opacity = '0';
  }

  toast(text: string): void {
    const toast = el('div', 'toast', text);
    this.toasts.append(toast);
    window.setTimeout(() => toast.remove(), 3700);
  }

  showSaving(): void {
    this.saveIndicator.style.opacity = '1';
    this.saveTimer = 1.8;
  }

  /** During a Hush, only the noise meter matters, so it stays up and everything else goes. */
  setHush(active: boolean): void {
    this.hushing = active;
    if (active) {
      this.objective.style.opacity = '0';
      this.status.style.opacity = '1';
    }
  }

  setCrosshairVisible(visible: boolean): void {
    this.dot.style.opacity = visible ? '1' : '0';
  }

  update(dt: number, battery: number, noise: number): void {
    if (this.objectiveTimer > 0) {
      this.objectiveTimer -= dt;
      if (this.objectiveTimer <= 0) this.objective.style.opacity = '0';
    }
    if (this.subtitleTimer > 0) {
      this.subtitleTimer -= dt;
      if (this.subtitleTimer <= 0) this.nextSubtitle();
    }
    if (this.saveTimer > 0) {
      this.saveTimer -= dt;
      if (this.saveTimer <= 0) this.saveIndicator.style.opacity = '0';
    }
    if (this.controlsTimer > 0) {
      this.controlsTimer -= dt;
      if (this.controlsTimer <= 0) this.controls.style.opacity = '0';
    }

    this.batteryFill.style.width = `${battery.toFixed(1)}%`;
    this.batteryFill.style.background = battery < 15 ? 'var(--alert)' : '#d8d2bf';
    this.noiseFill.style.width = `${(noise * 100).toFixed(0)}%`;
    this.noiseBar.classList.toggle('loud', noise > 0.2);

    // The status lines come up when something's changing, and fade once they settle.
    if (battery < 15 || noise > 0.5 || this.hushing) this.statusTimer = 3;
    if (this.statusTimer > 0) {
      this.statusTimer -= dt;
      this.status.style.opacity = '1';
    } else {
      this.status.style.opacity = '0';
    }
  }
}
