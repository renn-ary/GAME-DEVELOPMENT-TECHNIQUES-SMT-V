import type { GameAction } from '../core/Settings';
import type { InputManager } from '../core/InputManager';
import { t } from '../i18n';

/** Native Android touch overlay. It feeds the same actions used by keyboard/gamepad. */
export class MobileControls {
  readonly root: HTMLDivElement;
  private joystick: HTMLDivElement;
  private knob: HTMLDivElement;
  private lookArea: HTMLDivElement;
  private activeStick: number | null = null;
  private activeLook: number | null = null;
  private lookX = 0;
  private lookY = 0;
  private interactButton: HTMLButtonElement;
  private disposed = false;
  private labels: { button: HTMLButtonElement; key: string }[] = [];

  constructor(private input: InputManager) {
    this.root = document.createElement('div');
    this.root.className = 'mobile-controls';
    this.root.hidden = true;

    this.lookArea = document.createElement('div');
    this.lookArea.className = 'mobile-look-area';
    this.lookArea.setAttribute('aria-label', 'Swipe to look around');
    this.lookArea.addEventListener('pointerdown', (event) => this.beginLook(event));
    this.lookArea.addEventListener('pointermove', (event) => this.moveLook(event));
    this.lookArea.addEventListener('pointerup', (event) => this.endLook(event));
    this.lookArea.addEventListener('pointercancel', (event) => this.endLook(event));

    this.joystick = document.createElement('div');
    this.joystick.className = 'mobile-joystick';
    this.joystick.setAttribute('role', 'presentation');
    this.knob = document.createElement('div');
    this.knob.className = 'mobile-joystick-knob';
    this.joystick.append(this.knob);
    this.joystick.addEventListener('pointerdown', (event) => this.beginStick(event));
    this.joystick.addEventListener('pointermove', (event) => this.moveStick(event));
    this.joystick.addEventListener('pointerup', (event) => this.endStick(event));
    this.joystick.addEventListener('pointercancel', (event) => this.endStick(event));

    const top = document.createElement('div');
    top.className = 'mobile-top-controls';
    top.append(
      this.makeButton('pause', 'II', 'action.pause'),
      this.makeButton('inventory', 'BAG', 'action.inventory'),
      this.makeButton('journal', 'LOG', 'action.journal'),
    );

    const actions = document.createElement('div');
    actions.className = 'mobile-action-controls';
    const runButton = this.makeButton('run', 'RUN', 'action.run', true);
    this.interactButton = this.makeButton('interact', 'USE', 'action.interact');
    this.interactButton.hidden = true;
    actions.append(
      this.interactButton,
      runButton,
      this.makeButton('crouch', 'CROUCH', 'action.crouch'),
      this.makeButton('flashlight', 'LIGHT', 'action.flashlight'),
    );

    this.root.append(this.lookArea, this.joystick, top, actions);
  }

  private makeButton(action: GameAction, shortLabel: string, translationKey: string, hold = false): HTMLButtonElement {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `mobile-control-button mobile-${action}`;
    button.textContent = shortLabel;
    button.setAttribute('aria-label', t(translationKey));
    button.title = t(translationKey);
    this.labels.push({ button, key: translationKey });
    button.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (button.disabled) return;
      button.classList.add('pressed');
      try { button.setPointerCapture(event.pointerId); } catch { /* capture is optional */ }
      if (hold) this.input.setTouchRun(true);
      else this.input.queuePress(action);
    });
    const release = (event: PointerEvent) => {
      event.preventDefault();
      event.stopPropagation();
      button.classList.remove('pressed');
      if (hold) this.input.setTouchRun(false);
    };
    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', release);
    button.addEventListener('lostpointercapture', release);
    return button;
  }

  private beginStick(event: PointerEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.activeStick = event.pointerId;
    try { this.joystick.setPointerCapture(event.pointerId); } catch { /* optional */ }
    this.moveStick(event);
  }

  private moveStick(event: PointerEvent): void {
    if (this.activeStick !== event.pointerId) return;
    const rect = this.joystick.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const max = rect.width * 0.34;
    let dx = (event.clientX - cx) / max;
    let dy = (event.clientY - cy) / max;
    const length = Math.hypot(dx, dy);
    if (length > 1) { dx /= length; dy /= length; }
    const deadzone = 0.12;
    if (Math.hypot(dx, dy) < deadzone) { dx = 0; dy = 0; }
    this.input.setTouchMove(dx, -dy);
    this.knob.style.transform = `translate(${dx * max}px, ${dy * max}px)`;
  }

  private endStick(event: PointerEvent): void {
    if (this.activeStick !== event.pointerId) return;
    this.activeStick = null;
    this.input.setTouchMove(0, 0);
    this.knob.style.transform = 'translate(0, 0)';
  }

  private beginLook(event: PointerEvent): void {
    if (this.activeLook !== null) return;
    event.preventDefault();
    this.activeLook = event.pointerId;
    this.lookX = event.clientX;
    this.lookY = event.clientY;
    try { this.lookArea.setPointerCapture(event.pointerId); } catch { /* optional */ }
  }

  private moveLook(event: PointerEvent): void {
    if (this.activeLook !== event.pointerId) return;
    event.preventDefault();
    const dx = event.clientX - this.lookX;
    const dy = event.clientY - this.lookY;
    this.lookX = event.clientX;
    this.lookY = event.clientY;
    this.input.addTouchLook(dx * 1.35, dy * 1.35);
  }

  private endLook(event: PointerEvent): void {
    if (this.activeLook !== event.pointerId) return;
    this.activeLook = null;
  }

  refreshLanguage(): void {
    for (const { button, key } of this.labels) {
      button.setAttribute('aria-label', t(key));
      button.title = t(key);
    }
  }

  setInteractState(visible: boolean, disabled: boolean): void {
    this.interactButton.hidden = !visible;
    this.interactButton.disabled = disabled;
    this.interactButton.classList.toggle('disabled', disabled);
  }

  setVisible(visible: boolean): void {
    this.root.hidden = !visible;
    if (!visible) {
      this.activeStick = null;
      this.activeLook = null;
      this.input.setTouchMove(0, 0);
      this.input.setTouchRun(false);
      this.input.clearPresses();
      this.knob.style.transform = 'translate(0, 0)';
    }
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.setVisible(false);
    this.root.remove();
  }
}
