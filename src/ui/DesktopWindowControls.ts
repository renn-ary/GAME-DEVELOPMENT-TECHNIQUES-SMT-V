
import { isTauri } from "@tauri-apps/api/core";
import { getCurrentWindow } from "@tauri-apps/api/window";

export class DesktopWindowControls {
  private root: HTMLDivElement;
  private controls: HTMLDivElement;
  private visible = false;
  private appWindow = getCurrentWindow();

  constructor() {
    this.root = document.createElement("div");
    this.root.className = "desktop-window-controls";

    this.controls = document.createElement("div");
    this.controls.className = "desktop-window-buttons";

    const minimize = this.createButton(
      "minimize",
      "−",
      "Minimize window",
      () => this.appWindow.minimize(),
    );

    const maximize = this.createButton(
      "maximize",
      "□",
      "Maximize or restore window",
      () => this.toggleMaximize(),
    );

    const close = this.createButton(
      "close",
      "×",
      "Close game",
      () => this.appWindow.close(),
    );

    this.controls.append(minimize, maximize, close);
    this.root.append(this.controls);
    document.body.append(this.root);

    // Deteksi posisi kursor selama Pointer Lock tidak aktif.
    window.addEventListener("mousemove", this.handleMouseMove);

    // Sembunyikan tombol ketika jendela kehilangan fokus.
    window.addEventListener("blur", this.handleWindowBlur);

    // Sembunyikan tombol selama kamera sedang menggunakan Pointer Lock.
    document.addEventListener(
      "pointerlockchange",
      this.handlePointerLockChange,
    );

    // Cegah klik tombol jendela diteruskan ke sistem input game.
    this.root.addEventListener("mousedown", (event) => {
      event.stopPropagation();
    });

    this.root.addEventListener("click", (event) => {
      event.stopPropagation();
    });
  }

  private createButton(
    className: string,
    symbol: string,
    label: string,
    action: () => Promise<unknown>,
  ): HTMLButtonElement {
    const button = document.createElement("button");

    button.type = "button";
    button.className = `desktop-window-button ${className}`;
    button.textContent = symbol;
    button.title = label;
    button.setAttribute("aria-label", label);

    button.addEventListener("click", (event) => {
      event.stopPropagation();
      void action();
    });

    return button;
  }

  private handleMouseMove = (event: MouseEvent): void => {
    // Jangan tampilkan tombol ketika kursor masih terkunci untuk kamera.
    if (document.pointerLockElement) {
      this.hide();
      return;
    }

    // Area pemicu di pojok kanan atas.
    const nearTopRight =
      event.clientX >= window.innerWidth - 190 &&
      event.clientY <= 55;

    // Area tombol agar tetap terlihat saat kursor bergerak ke tombol.
    const buttonArea = this.controls.getBoundingClientRect();

    const overButtons =
      this.visible &&
      event.clientX >= buttonArea.left &&
      event.clientX <= buttonArea.right &&
      event.clientY >= buttonArea.top &&
      event.clientY <= buttonArea.bottom;

    if (nearTopRight || overButtons) {
      void this.show();
    } else {
      this.hide();
    }
  };

  private handlePointerLockChange = (): void => {
    if (document.pointerLockElement) {
      this.hide();
    }
  };

  private handleWindowBlur = (): void => {
    this.hide();
  };

  private async show(): Promise<void> {
    if (!isTauri() || this.visible) return;

    this.visible = true;
    this.root.classList.add("visible");

    await this.updateMaximizeButton();
  }

  private hide(): void {
    if (!this.visible) return;

    this.visible = false;
    this.root.classList.remove("visible");
  }

  private async toggleMaximize(): Promise<void> {
    await this.appWindow.toggleMaximize();
    await this.updateMaximizeButton();
  }

  private async updateMaximizeButton(): Promise<void> {
    const maximizeButton = this.controls.querySelector(
      ".desktop-window-button.maximize",
    ) as HTMLButtonElement | null;

    if (!maximizeButton) return;

    const maximized = await this.appWindow.isMaximized();

    maximizeButton.textContent = maximized ? "❐" : "□";
    maximizeButton.title = maximized
      ? "Restore down"
      : "Maximize window";

    maximizeButton.setAttribute(
      "aria-label",
      maximizeButton.title,
    );
  }

  dispose(): void {
    window.removeEventListener("mousemove", this.handleMouseMove);
    window.removeEventListener("blur", this.handleWindowBlur);

    document.removeEventListener(
      "pointerlockchange",
      this.handlePointerLockChange,
    );

    this.root.remove();
  }
}
