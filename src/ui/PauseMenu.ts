import { t } from '../i18n';
import { button, el } from './dom';
import type { Screen } from './UIManager';

export interface PauseActions {
  resume(): void;
  inventory(): void;
  journal(): void;
  load(): void;
  settings(): void;
  quit(): void;
}

export class PauseMenu implements Screen {
  readonly root: HTMLElement;

  constructor(private actions: PauseActions) {
    this.root = el('div', 'screen menu-screen pause-menu-screen');
    this.render();
  }

  refreshLanguage(): void {
    this.render();
  }

  private render(): void {
    const { actions } = this;
    this.root.replaceChildren(
      el('h2', 'game-title', [el('small', '', t('menu.paused')), 'Men Engo']),
      el('div', 'signal-line'),
      el('nav', 'menu-list', [
        button('menu-item', t('menu.resume'), () => actions.resume()),
        button('menu-item', t('menu.inventory'), () => actions.inventory()),
        button('menu-item', t('menu.journal'), () => actions.journal()),
        button('menu-item', t('menu.load'), () => actions.load()),
        button('menu-item', t('menu.settings'), () => actions.settings()),
        button('menu-item', t('menu.quitTitle'), () => actions.quit()),
      ]),
    );
  }
}

export type LocalizedString = string | (() => string);

/** Asks before doing something that would lose progress. */
export class ConfirmScreen implements Screen {
  readonly root: HTMLElement;

  constructor(
    private message: LocalizedString,
    private confirmLabel: LocalizedString,
    private onConfirm: () => void,
    private onCancel: () => void,
  ) {
    this.root = el('div', 'screen overlay-screen');
    this.render();
  }

  refreshLanguage(): void {
    this.render();
  }

  private render(): void {
    const panel = el('div', 'panel');
    panel.style.width = 'min(520px, 100%)';
    const msg = typeof this.message === 'function' ? this.message() : this.message;
    const confirmText = typeof this.confirmLabel === 'function' ? this.confirmLabel() : this.confirmLabel;
    panel.append(
      el('div', 'panel-body', [el('p', 'inv-description', msg)]),
      el('div', 'panel-footer', [button('text-button', t('common.cancel'), this.onCancel), button('text-button', confirmText, this.onConfirm)]),
    );
    this.root.replaceChildren(panel);
  }
}
