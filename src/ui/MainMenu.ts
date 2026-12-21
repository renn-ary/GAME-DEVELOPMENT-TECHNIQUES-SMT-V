import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { t } from '../i18n';
import { button, el } from './dom';
import type { Screen } from './UIManager';

export interface MainMenuActions {
  canContinue(): boolean;
  storageWarning(): boolean;
  continueGame(): void;
  newGame(): void;
  loadGame(): void;
  settings(): void;
  credits(): void;
  quit(): void;
}

function signalLine(): SVGSVGElement {
  // A hand-drawn-looking trace of the carrier wave. It settles to flat in the centre.
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'signal-line');
  svg.setAttribute('viewBox', '0 0 360 24');
  svg.setAttribute('preserveAspectRatio', 'none');
  let d = 'M0 12';

  for (let x = 2; x <= 360; x += 2) {
    const envelope = Math.abs(x - 170) / 170;
    const y = 12 + Math.sin(x * 0.34) * Math.sin(x * 0.043) * 9 * envelope * envelope;
    d += ` L${x} ${y.toFixed(1)}`;
  }

  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  svg.append(path);

  return svg;
}

export class MainMenu implements Screen {
  readonly root: HTMLElement;
  readonly dismissible = false;
  private subtitleEl: HTMLElement;
  private continueButton: HTMLButtonElement;
  private newButton: HTMLButtonElement;
  private loadButton: HTMLButtonElement;
  private settingsButton: HTMLButtonElement;
  private creditsButton: HTMLButtonElement;
  private quitButton: HTMLButtonElement;
  private hint: HTMLElement;
  private footerEl: HTMLElement;

  constructor(private actions: MainMenuActions) {
    this.root = el('div', 'screen menu-screen main-menu-screen');

    this.subtitleEl = el('small', '', t('menu.subtitle'));
    const title = el('h1', 'game-title', [
      this.subtitleEl,
      'Men',
      el('br'),
      'Engo',
    ]);

    this.continueButton = button('menu-item', t('menu.continue'), () => actions.continueGame());
    this.newButton = button('menu-item', t('menu.new'), () => actions.newGame());
    this.loadButton = button('menu-item', t('menu.load'), () => actions.loadGame());
    this.settingsButton = button('menu-item', t('menu.settings'), () => actions.settings());
    this.creditsButton = button('menu-item', t('menu.credits'), () => actions.credits());
    this.quitButton = button('menu-item', t('menu.quit'), () => {
      // Android's previous quit callback only closed a Tauri window, which does
      // not exist in the Capacitor Android build. Use the native App plugin there.
      if (Capacitor.getPlatform() === 'android') {
        void App.exitApp();
        return;
      }
      actions.quit();
    });
    this.hint = el('div', 'menu-hint');
    this.footerEl = el('div', 'menu-footer', t('menu.footer'));

    const list = el('nav', 'menu-list', [
      this.continueButton,
      this.newButton,
      this.loadButton,
      this.settingsButton,
      this.creditsButton,
      this.quitButton,
    ]);

    this.root.append(title, signalLine(), list, this.hint, this.footerEl);
  }

  onOpen(): void {
    this.refresh();
  }

  refreshLanguage(): void {
    this.subtitleEl.textContent = t('menu.subtitle');
    this.continueButton.textContent = t('menu.continue');
    this.newButton.textContent = t('menu.new');
    this.loadButton.textContent = t('menu.load');
    this.settingsButton.textContent = t('menu.settings');
    this.creditsButton.textContent = t('menu.credits');
    this.quitButton.textContent = t('menu.quit');
    this.footerEl.textContent = t('menu.footer');
    this.refresh();
  }

  refresh(): void {
    const canContinue = this.actions.canContinue();

    this.continueButton.disabled = !canContinue;
    this.loadButton.disabled = !canContinue;

    this.hint.textContent = this.actions.storageWarning() ? t('menu.storageWarning') : '';
  }
}

export class CreditsScreen implements Screen {
  readonly root: HTMLElement;

  constructor(private onBack: () => void) {
    this.root = el('div', 'screen overlay-screen');
    this.render();
  }

  refreshLanguage(): void {
    this.render();
  }

  private render(): void {
    const panel = el('div', 'panel');
    panel.style.width = 'min(620px, 100%)';

    panel.append(
      el('div', 'panel-header', [
        el('h2', 'panel-title', t('credits.title')),
      ]),
      el('div', 'panel-body', [
        el('p', 'inv-description', t('credits.intro')),
        el('div', 'label', t('credits.builtWithLabel')),
        el('p', 'inv-description', t('credits.builtWithBody')),
        el('div', 'label', t('credits.fontsLabel')),
        el('p', 'inv-description', t('credits.fontsBody')),
      ]),
      el('div', 'panel-footer', [
        el('span', 'key-hint'),
        button('text-button', t('menu.back'), this.onBack),
      ]),
    );

    this.root.replaceChildren(panel);
  }
}
