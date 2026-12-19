// The hardware panels the player works with. Each one is only a view: the rules live in
// the puzzle classes, and these panels call them and then show the result.

import type { GameSession } from '../core/GameSession';
import type { PuzzleId } from '../core/Script';
import { t } from '../i18n';
import { DIAL_COUNT } from '../puzzles/ArchivePuzzle';
import { BREAKERS, type BreakerId } from '../puzzles/ElectricalPuzzle';
import { button, el } from './dom';
import type { Screen } from './UIManager';

export interface PuzzleHostUI {
  session(): GameSession;
  playSound(name: string): void;
  close(): void;
  /** Lets a successful solve linger for a moment before the panel goes away. */
  closeAfter(seconds: number): void;
}

function deviceFrame(
  title: string,
  subtitle: string,
  content: Node[],
  host: PuzzleHostUI,
  extraClass = '',
): { root: HTMLElement; titleEl: HTMLElement; subtitleEl: HTMLElement; hintEl: HTMLElement; stepAwayBtn: HTMLButtonElement } {
  const root = el('div', 'screen overlay-screen');
  const titleEl = el('span', '', title);
  const subtitleEl = el('span', '', subtitle);
  const hintEl = el('span', 'key-hint', t('puzzle.escStepAway'));
  const stepAwayBtn = button('text-button', t('puzzle.stepAway'), () => host.close());
  const device = el('div', `device ${extraClass}`);
  device.append(
    el('div', 'device-title', [titleEl, subtitleEl]),
    ...content,
    el('div', 'device-footer', [hintEl, stepAwayBtn]),
  );
  root.append(device);
  return { root, titleEl, subtitleEl, hintEl, stepAwayBtn };
}

export class KeypadUI implements Screen {
  readonly root: HTMLElement;
  private entry = '';
  private display = el('div', 'keypad-display');
  private solvedAlready = false;
  private frame: ReturnType<typeof deviceFrame>;

  constructor(
    private puzzleId: 'records_keypad' | 'director_safe',
    private host: PuzzleHostUI,
  ) {
    const keys = el('div', 'keypad-keys');
    for (const key of ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'E']) {
      const element = el('button', 'hw-key', key, { type: 'button' });
      element.addEventListener('click', () => this.press(key));
      keys.append(element);
    }
    this.frame = deviceFrame(
      t(`puzzle.keypad.${puzzleId}.title`),
      t('puzzle.keypad.subtitle'),
      [this.display, keys],
      host,
      'keypad-device',
    );
    this.root = this.frame.root;
    this.refresh();
  }

  refreshLanguage(): void {
    this.frame.titleEl.textContent = t(`puzzle.keypad.${this.puzzleId}.title`);
    this.frame.subtitleEl.textContent = t('puzzle.keypad.subtitle');
    this.frame.hintEl.textContent = t('puzzle.escStepAway');
    this.frame.stepAwayBtn.textContent = t('puzzle.stepAway');
    if (this.solvedAlready) this.display.textContent = t('puzzle.keypad.open');
  }

  private get puzzle() {
    const { puzzles } = this.host.session();
    return this.puzzleId === 'records_keypad' ? puzzles.recordsKeypad : puzzles.directorSafe;
  }

  private refresh(): void {
    const length = this.puzzle.length;
    this.display.textContent = this.entry.padEnd(length, '–');
  }

  private press(key: string): void {
    if (this.solvedAlready) return;
    if (key === 'C') {
      this.entry = '';
      this.host.playSound('keypad:beep');
    } else if (key === 'E') {
      this.submit();
      return;
    } else if (this.entry.length < this.puzzle.length) {
      this.entry += key;
      this.host.playSound('keypad:beep');
    }
    this.refresh();
    if (this.entry.length === this.puzzle.length) this.submit();
  }

  private submit(): void {
    if (this.entry.length < this.puzzle.length) return;
    const ok = this.host.session().puzzles.enterCode(this.puzzleId, this.entry);
    this.entry = ok ? this.entry : '';
    if (ok) {
      this.solvedAlready = true;
      this.display.classList.add('ok');
      this.display.textContent = t('puzzle.keypad.open');
      this.host.closeAfter(0.8);
      return;
    }
    this.host.playSound('keypad:bad');
    this.display.textContent = t('puzzle.keypad.err');
    window.setTimeout(() => this.refresh(), 600);
  }

  onKey(code: string): boolean {
    const digit = code.startsWith('Digit') ? code.slice(5) : code.startsWith('Numpad') ? code.slice(6) : null;
    if (digit && /^\d$/.test(digit)) {
      this.press(digit);
      return true;
    }
    if (code === 'Backspace') {
      this.entry = this.entry.slice(0, -1);
      this.refresh();
      return true;
    }
    if (code === 'Enter') {
      this.submit();
      return true;
    }
    return false;
  }
}

export class ElectricalUI implements Screen {
  readonly root: HTMLElement;
  private breakers = new Map<BreakerId, { nameEl: HTMLElement; tagEl: HTMLElement; toggle: HTMLButtonElement; state: HTMLElement }>();
  private socket = el('div', 'fuse-socket');
  private fuseLabel = el('span', '', t('puzzle.electrical.socket'));
  private fuseAction = el('div');
  private lever: HTMLButtonElement;
  private status = el('div', 'device-status');
  private statusKey: string;
  private frame: ReturnType<typeof deviceFrame>;

  constructor(private host: PuzzleHostUI) {
    const board = el('div', 'board-row');
    for (const id of BREAKERS) {
      const nameText = t(`puzzle.electrical.breaker.${id}.name`);
      const nameEl = el('div', 'breaker-name', nameText);
      const tagEl = el('div', 'breaker-tag', t(`puzzle.electrical.breaker.${id}.tag`));
      const toggle = el('button', 'breaker-switch', undefined, { type: 'button', 'aria-label': nameText });
      toggle.addEventListener('click', () => {
        this.host.session().puzzles.toggleBreaker(id);
        this.host.playSound('switch:toggle');
        this.refresh();
      });
      const state = el('div', 'breaker-state');
      this.breakers.set(id, { nameEl, tagEl, toggle, state });
      board.append(el('div', 'breaker', [nameEl, tagEl, toggle, state]));
    }
    this.lever = el('button', 'big-lever', t('puzzle.electrical.energise'), { type: 'button' });
    this.lever.addEventListener('click', () => this.energise());
    const row = el('div', 'fuse-row', [this.fuseLabel, this.socket, this.fuseAction]);
    const leverRow = el('div', '', [this.lever]);
    leverRow.style.textAlign = 'right';
    leverRow.style.marginTop = '18px';
    this.frame = deviceFrame(
      t('puzzle.electrical.title'),
      t('puzzle.electrical.subtitle'),
      [row, board, leverRow, this.status],
      host,
    );
    this.root = this.frame.root;
    this.statusKey = host.session().puzzles.electrical.solved ? 'puzzle.electrical.live' : 'puzzle.electrical.dead';
    this.status.textContent = t(this.statusKey);
    this.refresh();
  }

  refreshLanguage(): void {
    this.frame.titleEl.textContent = t('puzzle.electrical.title');
    this.frame.subtitleEl.textContent = t('puzzle.electrical.subtitle');
    this.frame.hintEl.textContent = t('puzzle.escStepAway');
    this.frame.stepAwayBtn.textContent = t('puzzle.stepAway');
    this.fuseLabel.textContent = t('puzzle.electrical.socket');
    this.lever.textContent = t('puzzle.electrical.energise');
    this.status.textContent = t(this.statusKey);
    for (const [id, parts] of this.breakers) {
      const nameText = t(`puzzle.electrical.breaker.${id}.name`);
      parts.nameEl.textContent = nameText;
      parts.tagEl.textContent = t(`puzzle.electrical.breaker.${id}.tag`);
      parts.toggle.setAttribute('aria-label', nameText);
    }
    this.refresh();
  }

  private energise(): void {
    const result = this.host.session().puzzles.energise();
    if (result === 'solved') {
      this.status.classList.remove('fault');
      this.statusKey = 'puzzle.electrical.live';
      this.status.textContent = t(this.statusKey);
      this.host.closeAfter(1.2);
    } else {
      this.status.classList.add('fault');
      this.statusKey = `puzzle.electrical.err.${result}`;
      this.status.textContent = t(this.statusKey);
      this.host.playSound(result === 'short' || result === 'backfeed' ? 'spark' : 'relay:clunk');
    }
    this.refresh();
  }

  private refresh(): void {
    const { puzzles, inventory } = this.host.session();
    const { electrical } = puzzles;
    for (const [id, parts] of this.breakers) {
      const on = electrical.breakers[id];
      parts.toggle.classList.toggle('on', on);
      parts.state.textContent = t(on ? 'puzzle.electrical.closed' : 'puzzle.electrical.open');
    }
    this.socket.classList.toggle('fitted', electrical.fuseSeated);
    if (electrical.fuseSeated) {
      this.fuseAction.replaceChildren(el('span', '', t('puzzle.electrical.seated')));
    } else {
      const fit = button('text-button', t(inventory.has('fuse_30a') ? 'puzzle.electrical.fitFuse' : 'puzzle.electrical.noFuse'), () => {
        if (puzzles.seatFuse()) this.host.playSound('relay:clunk');
        this.refresh();
      }, !inventory.has('fuse_30a'));
      this.fuseAction.replaceChildren(fit);
    }
  }
}

export class ArchiveUI implements Screen {
  readonly root: HTMLElement;
  private faces: HTMLElement[] = [];
  private upButtons: HTMLButtonElement[] = [];
  private downButtons: HTMLButtonElement[] = [];
  private captionSeries = el('span', '', t('puzzle.archive.series'));
  private captionTest = el('span', '', t('puzzle.archive.testNo'));
  private captionTime = el('span', '', t('puzzle.archive.time'));
  private lever: HTMLButtonElement;
  private status = el('div', 'device-status');
  private statusKey = 'puzzle.archive.enter';
  private frame: ReturnType<typeof deviceFrame>;

  constructor(private host: PuzzleHostUI) {
    const row = el('div', 'dial-row');
    for (let i = 0; i < DIAL_COUNT; i++) {
      const face = el('div', 'dial-face');
      this.faces.push(face);
      const up = el('button', '', '▲', { type: 'button', 'aria-label': t('puzzle.archive.dialUp', { index: i + 1 }) });
      const down = el('button', '', '▼', { type: 'button', 'aria-label': t('puzzle.archive.dialDown', { index: i + 1 }) });
      this.upButtons.push(up);
      this.downButtons.push(down);
      up.addEventListener('click', () => this.rotate(i, -1));
      down.addEventListener('click', () => this.rotate(i, 1));
      row.append(el('div', 'dial', [up, face, down]));
      if (i === 0 || i === 2) row.append(el('span', 'dial-sep', '/'));
    }
    const caption = el('div', 'dial-caption', [this.captionSeries, this.captionTest, this.captionTime]);
    this.lever = el('button', 'big-lever', t('puzzle.archive.retrieve'), { type: 'button' });
    this.lever.addEventListener('click', () => this.pull());
    const leverRow = el('div', '', [this.lever]);
    leverRow.style.textAlign = 'center';
    leverRow.style.marginTop = '18px';
    this.status.textContent = t(this.statusKey);
    this.frame = deviceFrame(t('puzzle.archive.title'), t('puzzle.archive.subtitle'), [row, caption, leverRow, this.status], host);
    this.root = this.frame.root;
    this.refresh();
  }

  refreshLanguage(): void {
    this.frame.titleEl.textContent = t('puzzle.archive.title');
    this.frame.subtitleEl.textContent = t('puzzle.archive.subtitle');
    this.frame.hintEl.textContent = t('puzzle.escStepAway');
    this.frame.stepAwayBtn.textContent = t('puzzle.stepAway');
    this.captionSeries.textContent = t('puzzle.archive.series');
    this.captionTest.textContent = t('puzzle.archive.testNo');
    this.captionTime.textContent = t('puzzle.archive.time');
    this.lever.textContent = t('puzzle.archive.retrieve');
    this.status.textContent = t(this.statusKey);
    this.upButtons.forEach((btn, i) => btn.setAttribute('aria-label', t('puzzle.archive.dialUp', { index: i + 1 })));
    this.downButtons.forEach((btn, i) => btn.setAttribute('aria-label', t('puzzle.archive.dialDown', { index: i + 1 })));
  }

  private rotate(index: number, direction: 1 | -1): void {
    this.host.session().puzzles.rotateDial(index, direction);
    this.host.playSound('switch:toggle');
    this.refresh();
  }

  private pull(): void {
    this.host.playSound('lever:pull');
    const ok = this.host.session().puzzles.pullArchiveLever();
    if (ok) {
      this.status.classList.remove('fault');
      this.statusKey = 'puzzle.archive.located';
      this.status.textContent = t(this.statusKey);
      this.host.closeAfter(1.4);
    } else {
      this.status.classList.add('fault');
      this.statusKey = 'puzzle.archive.notFound';
      this.status.textContent = t(this.statusKey);
      this.host.playSound('keypad:bad');
    }
  }

  private refresh(): void {
    const { archive } = this.host.session().puzzles;
    this.faces.forEach((face, i) => {
      face.textContent = archive.label(i);
    });
  }
}

export class CentralUI implements Screen {
  readonly root: HTMLElement;
  private list = el('div');
  private status = el('div', 'device-status');
  private statusKey: string;
  private frame: ReturnType<typeof deviceFrame>;

  constructor(private host: PuzzleHostUI) {
    const { central } = host.session().puzzles;
    this.statusKey = central.solved
      ? 'puzzle.central.status.released'
      : central.generator
        ? 'puzzle.central.status.running'
        : 'puzzle.central.status.offline';
    this.status.textContent = t(this.statusKey);
    this.frame = deviceFrame(t('puzzle.central.title'), t('puzzle.central.subtitle'), [this.list, this.status], host);
    this.root = this.frame.root;
    this.refresh();
  }

  refreshLanguage(): void {
    this.frame.titleEl.textContent = t('puzzle.central.title');
    this.frame.subtitleEl.textContent = t('puzzle.central.subtitle');
    this.frame.hintEl.textContent = t('puzzle.escStepAway');
    this.frame.stepAwayBtn.textContent = t('puzzle.stepAway');
    this.status.textContent = t(this.statusKey);
    this.refresh();
  }

  private operate(control: 'generator' | 'ventilation' | 'dampers' | 'release'): void {
    const { puzzles } = this.host.session();
    const result = puzzles.operateCentral(control);
    if (result === 'ok') {
      this.host.playSound(control === 'generator' ? 'power:restore' : 'relay:clunk');
      this.status.classList.remove('fault');
      const keyMap = {
        generator: 'puzzle.central.ok.generator',
        ventilation: puzzles.central.ventilation ? 'puzzle.central.ok.ventOn' : 'puzzle.central.ok.ventOff',
        dampers: 'puzzle.central.ok.dampers',
        release: 'puzzle.central.ok.release',
      };
      this.statusKey = keyMap[control];
      this.status.textContent = t(this.statusKey);
      if (control === 'release') this.host.closeAfter(1.6);
    } else {
      this.status.classList.add('fault');
      const key = `puzzle.central.fault.${result}`;
      this.statusKey = t(key, '') ? key : 'puzzle.central.faultGeneric';
      this.status.textContent = t(this.statusKey);
      this.host.playSound(result.startsWith('fault') ? 'spark' : 'keypad:bad');
    }
    this.refresh();
  }

  private row(lamp: string, name: string, sub: string, control: HTMLElement): HTMLElement {
    return el('div', 'system-row', [el('div', `lamp ${lamp}`), el('div', '', [el('div', 'system-name', name), el('div', 'system-sub', sub)]), control]);
  }

  private action(label: string, onClick: () => void, disabled = false): HTMLButtonElement {
    const element = el('button', 'system-button', label, { type: 'button' });
    element.disabled = disabled;
    element.addEventListener('click', onClick);
    return element;
  }

  private refresh(): void {
    const { puzzles, inventory } = this.host.session();
    const c = puzzles.central;
    this.list.replaceChildren(
      this.row(
        c.coolant ? 'on' : '',
        t('puzzle.central.row.coolant'),
        t('puzzle.central.row.coolantSub'),
        el('span', 'system-sub', t(c.coolant ? 'puzzle.central.row.flowing' : 'puzzle.central.row.noFlow')),
      ),
      this.row(
        c.keyInserted ? 'on' : '',
        t('puzzle.central.row.ignition'),
        t(c.keyInserted ? 'puzzle.central.row.keyTurned' : 'puzzle.central.row.heldByDirector'),
        this.action(
          t(inventory.has('ignition_key') && !c.keyInserted ? 'puzzle.central.row.insertKey' : c.keyInserted ? 'puzzle.central.row.inserted' : 'puzzle.central.row.noKey'),
          () => {
            if (puzzles.insertIgnitionKey()) this.host.playSound('relay:clunk');
            this.refresh();
          },
          c.keyInserted || !inventory.has('ignition_key'),
        ),
      ),
      this.row(
        c.generator ? 'on' : '',
        t('puzzle.central.row.generator'),
        t(c.generator ? 'puzzle.central.row.running' : 'puzzle.central.row.stopped'),
        this.action(t('puzzle.central.row.start'), () => this.operate('generator'), c.generator),
      ),
      this.row(
        c.ventilation ? 'warn' : '',
        t('puzzle.central.row.fans'),
        t(c.ventilation ? 'puzzle.central.row.running' : 'puzzle.central.row.stopped'),
        this.action(t(c.ventilation ? 'puzzle.central.row.stopFans' : 'puzzle.central.row.startFans'), () => this.operate('ventilation')),
      ),
      this.row(
        c.dampers ? 'on' : '',
        t('puzzle.central.row.dampers'),
        t(c.dampers ? 'puzzle.central.row.seated' : 'puzzle.central.row.open'),
        this.action(t('puzzle.central.row.seat'), () => this.operate('dampers'), c.dampers),
      ),
      this.row(
        c.solved ? 'on' : 'alert',
        t('puzzle.central.row.annexDoor'),
        t(c.solved ? 'puzzle.central.row.released' : 'puzzle.central.row.holding'),
        this.action(t('puzzle.central.row.release'), () => this.operate('release'), c.solved),
      ),
    );
  }
}

export function createPuzzleScreen(id: PuzzleId, host: PuzzleHostUI): Screen {
  switch (id) {
    case 'records_keypad':
    case 'director_safe':
      return new KeypadUI(id, host);
    case 'electrical':
      return new ElectricalUI(host);
    case 'archive':
      return new ArchiveUI(host);
    case 'central':
      return new CentralUI(host);
  }
}
