import { t } from '../i18n';
import { SAVE_SLOTS, type SaveManager, type SaveSlot } from '../saving/SaveManager';
import { button, el, formatDate, formatTime } from './dom';
import type { Screen } from './UIManager';

const SLOT_KEYS: Record<SaveSlot, string> = {
  auto: 'save.slot.auto',
  slot1: 'save.slot.slot1',
  slot2: 'save.slot.slot2',
  slot3: 'save.slot.slot3',
};

export class SaveLoadUI implements Screen {
  readonly root: HTMLElement;

  /** In save mode, the autosave slot is hidden. In load mode, empty slots are disabled. */
  constructor(
    private mode: 'save' | 'load',
    private saves: SaveManager,
    private onChoose: (slot: SaveSlot) => void,
    private onBack: () => void,
  ) {
    this.root = el('div', 'screen overlay-screen');
    this.render();
  }

  refreshLanguage(): void {
    this.render();
  }

  private render(): void {
    const { mode, saves, onChoose, onBack } = this;
    const panel = el('div', 'panel');
    panel.style.width = 'min(640px, 100%)';
    const slots = mode === 'save' ? SAVE_SLOTS.filter((slot) => slot !== 'auto') : SAVE_SLOTS;
    const summaries = saves.list();

    const rows = slots.map((slot) => {
      const summary = summaries.find((entry) => entry.slot === slot);
      const place = summary
        ? (summary.room ? t(`room.${summary.room}`, summary.label) : summary.label)
        : t('save.empty');
      const row = el('button', 'slot', [
        el('span', 'slot-name', t(SLOT_KEYS[slot])),
        el('span', 'slot-place', place),
        el('span', 'slot-meta', summary ? `${formatDate(summary.savedAt)} · ${formatTime(summary.playtime)}` : ''),
      ], { type: 'button', 'data-nav': true });
      row.disabled = mode === 'load' && !summary;
      row.addEventListener('click', () => onChoose(slot));
      return row;
    });

    panel.append(
      el('div', 'panel-header', [
        el('h2', 'panel-title', t(mode === 'save' ? 'save.title.save' : 'save.title.load')),
        el('span', 'label', mode === 'save' ? t('save.subtitle.save') : ''),
      ]),
      el('div', 'panel-body', [el('div', 'slot-list', rows)]),
      el('div', 'panel-footer', [el('span', 'key-hint'), button('text-button', t('menu.back'), onBack)]),
    );
    this.root.replaceChildren(panel);
  }
}
