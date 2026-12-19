import type { GameSession } from '../core/GameSession';
import { t } from '../i18n';
import { INVENTORY_CAPACITY } from '../inventory/InventorySystem';
import { ItemDatabase } from '../inventory/ItemDatabase';
import type { ItemDef } from '../inventory/Item';
import { button, el, keyLabel } from './dom';
import type { Screen } from './UIManager';

export interface InventoryHost {
  session(): GameSession;
  icon(itemId: string): string;
  /** Shows the item's 3D model turning behind the transparent centre of the screen. */
  showInspector(itemId: string | null): void;
  rotateInspector(dx: number, dy: number): void;
  openDocument(docId: string): void;
  playSound(name: string): void;
  say(text: string): void;
  closeKey: string;
  onClose(): void;
}

const KIND_LABEL: Record<ItemDef['kind'], string> = {
  key: 'inventory.key',
  puzzle: 'inventory.part',
  consumable: 'inventory.supply',
  document: 'inventory.paper',
};

export class InventoryUI implements Screen {
  readonly root: HTMLElement;
  private titleEl: HTMLElement;
  private slotsEl: HTMLElement;
  private grid = el('div', 'inventory-grid');
  private details = el('div', 'inv-details');
  private selected = 0;
  private dragging = false;
  private listeners: (() => void)[] = [];

  constructor(private host: InventoryHost) {
    this.root = el('div', 'screen inventory-screen');
    this.titleEl = el('h2', 'panel-title', t('inventory.title'));
    this.slotsEl = el('div', 'label', t('inventory.slots', { count: INVENTORY_CAPACITY }));
    const left = el('div', '', [
      this.titleEl,
      this.slotsEl,
      this.grid,
    ]);
    const center = el('div');
    center.style.cursor = 'grab';
    const right = el('div', '', [this.details]);
    right.style.display = 'flex';
    right.style.flexDirection = 'column';
    right.style.justifyContent = 'flex-end';
    this.root.append(left, center, right);

    // Dragging anywhere in the middle of the screen turns the item over.
    center.addEventListener('mousedown', () => {
      this.dragging = true;
      center.style.cursor = 'grabbing';
    });
    const move = (event: MouseEvent) => {
      if (this.dragging) this.host.rotateInspector(event.movementX, event.movementY);
    };
    const up = () => {
      this.dragging = false;
      center.style.cursor = 'grab';
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
    this.listeners.push(() => window.removeEventListener('mousemove', move), () => window.removeEventListener('mouseup', up));
  }

  onOpen(): void {
    const items = this.host.session().inventory.items;
    const first = items.findIndex((id) => id !== null);
    this.selected = first < 0 ? 0 : first;
    this.render();
  }

  refreshLanguage(): void {
    this.titleEl.textContent = t('inventory.title');
    this.slotsEl.textContent = t('inventory.slots', { count: INVENTORY_CAPACITY });
    this.render();
  }

  onClose(): void {
    this.host.showInspector(null);
    for (const off of this.listeners) off();
    this.listeners = [];
  }

  onKey(code: string): boolean {
    if (code === this.host.closeKey) {
      this.host.onClose();
      return true;
    }
    const step: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 };
    if (code in step) {
      this.selected = (this.selected + step[code] + INVENTORY_CAPACITY) % INVENTORY_CAPACITY;
      this.host.playSound('ui:hover');
      this.render();
      return true;
    }
    if (code === 'Enter') {
      this.useSelected();
      return true;
    }
    return false;
  }

  private useSelected(): void {
    const session = this.host.session();
    const id = session.inventory.items[this.selected];
    if (!id) return;
    const result = session.useItem(id);
    if (result.docId) {
      this.host.playSound('paper');
      this.host.openDocument(result.docId);
      return;
    }
    if (result.used) this.host.playSound('battery');
    else this.host.playSound('ui:error');
    if (result.text) this.host.say(result.text);
    this.render();
  }

  private render(): void {
    const session = this.host.session();
    const items = session.inventory.items;

    this.grid.replaceChildren(
      ...items.map((id, index) => {
        const slot = el('button', `inv-slot${id ? '' : ' empty'}${index === this.selected ? ' selected' : ''}`, undefined, {
          type: 'button',
          'aria-label': id ? (ItemDatabase.get(id)?.name ?? '') : t('inventory.empty'),
        });
        if (id) {
          const item = ItemDatabase.get(id) as ItemDef;
          slot.append(el('img', '', undefined, { src: this.host.icon(id), alt: item.name, draggable: false }), el('span', 'inv-kind', t(KIND_LABEL[item.kind])));
        }
        slot.addEventListener('click', () => {
          this.selected = index;
          this.host.playSound('ui:select');
          this.render();
        });
        slot.addEventListener('dblclick', () => this.useSelected());
        return slot;
      }),
    );

    const id = items[this.selected];
    const item = id ? ItemDatabase.get(id) : undefined;
    this.host.showInspector(id ?? null);

    const battery = el('div', 'battery-readout', [
      el('div', 'label', t('inventory.torchReadout', { percent: Math.round(session.battery) })),
      (() => {
        const bar = el('div', 'battery-bar');
        const fill = el('div');
        fill.style.width = `${session.battery}%`;
        bar.append(fill);
        return bar;
      })(),
    ]);

    const close = el('div', 'key-hint', [el('span', 'keycap', keyLabel(this.host.closeKey)), `${t('common.close')}  `]);
    close.style.marginTop = '16px';

    if (!item) {
      this.details.replaceChildren(el('div', 'label', t('inventory.empty')), battery, close);
      return;
    }
    const canUse = item.kind === 'consumable' || item.kind === 'document';
    const actionLabel = item.kind === 'document' ? t('common.read') : t('common.use');
    this.details.replaceChildren(
      el('div', 'label', t(KIND_LABEL[item.kind])),
      el('h3', 'inv-name', item.name),
      el('p', 'inv-description', item.description),
      el('div', 'inv-actions', canUse ? [button('text-button', actionLabel, () => this.useSelected())] : [el('span', 'key-hint', t('inventory.autoUseHint'))]),
      battery,
      close,
    );
  }
}

/** The pneumatic post: moves items between the bag and shared storage. */
export class PostUI implements Screen {
  readonly root: HTMLElement;
  private titleEl: HTMLElement;
  private subtitleEl: HTMLElement;
  private descEl: HTMLElement;
  private closeBtn: HTMLButtonElement;
  private body = el('div', 'post-columns');

  constructor(
    private session: () => GameSession,
    private playSound: (name: string) => void,
    private onClose_: () => void,
  ) {
    this.root = el('div', 'screen overlay-screen');
    this.titleEl = el('h2', 'panel-title', t('post.title'));
    this.subtitleEl = el('span', 'label', t('post.subtitle'));
    this.descEl = el('p', 'inv-description', t('post.description'));
    this.closeBtn = button('text-button', t('common.close'), () => this.onClose_());
    const panel = el('div', 'panel');
    panel.append(
      el('div', 'panel-header', [this.titleEl, this.subtitleEl]),
      el('div', 'panel-body', [this.descEl, this.body]),
      el('div', 'panel-footer', [el('span', 'key-hint'), this.closeBtn]),
    );
    this.root.append(panel);
    this.render();
  }

  refreshLanguage(): void {
    this.titleEl.textContent = t('post.title');
    this.subtitleEl.textContent = t('post.subtitle');
    this.descEl.textContent = t('post.description');
    this.closeBtn.textContent = t('common.close');
    this.render();
  }

  private render(): void {
    const { inventory } = this.session();
    const carried = inventory.items
      .map((id, index) => ({ id, index }))
      .filter((entry): entry is { id: string; index: number } => entry.id !== null);

    const left = carried.length
      ? carried.map(({ id, index }) => this.row(id, t('post.send'), () => inventory.sendToStorage(index)))
      : [el('div', 'post-empty', t('post.emptyCarried'))];
    const right = inventory.storage.length
      ? inventory.storage.map((id, index) => this.row(id, t('post.take'), () => inventory.takeFromStorage(index)))
      : [el('div', 'post-empty', t('post.emptyStation'))];

    this.body.replaceChildren(
      el('div', '', [el('div', 'label', t('post.carriedCount', { count: carried.length, max: INVENTORY_CAPACITY })), el('div', 'post-list', left)]),
      el('div', '', [el('div', 'label', t('post.inPost')), el('div', 'post-list', right)]),
    );
  }

  private row(id: string, verb: string, act: () => boolean): HTMLElement {
    const item = ItemDatabase.get(id) as ItemDef;
    const row = el('button', 'post-row', [item.name, el('span', '', verb)], { type: 'button', 'data-nav': true });
    row.addEventListener('click', () => {
      if (act()) this.playSound('post:thunk');
      else this.playSound('ui:error');
      this.render();
    });
    return row;
  }
}
