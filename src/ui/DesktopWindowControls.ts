import { isTauri } from "@tauri-apps/api/core";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { onLanguageChange, t } from "../i18n";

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

    const minimize = this.createButton("minimize", "−", t("window.minimize"), () =>
      this.appWindow.minimize(),
    );

    const maximize = this.createButton(
      "maximize",
      "□",
      t("window.maximize"),
      () => this.toggleMaximize(),
    );

    const close = this.createButton("close", "×", t("window.close"), () =>
      this.appWindow.close(),
    );

    onLanguageChange(() => {
      const updateLabel = (btn: HTMLButtonElement, key: string) => {
        const label = t(key);
        btn.title = label;
        btn.setAttribute("aria-label", label);
      };
      updateLabel(minimize, "window.minimize");
      updateLabel(maximize, "window.maximize");
      updateLabel(close, "window.close");
    });

    this.controls.append(minimize, maximize, close);
    this.root.append(this.controls);
    document.body.append(this.root);

    // Deteksi pergerakan kursor di seluruh halaman.
    document.addEventListener("pointermove", this.handlePointerMove, true);

    // Sembunyikan tombol ketika aplikasi kehilangan fokus.
    window.addEventListener("blur", this.handleWindowBlur);

    // Sembunyikan tombol selama Pointer Lock aktif.
    document.addEventListener(
      "pointerlockchange",
      this.handlePointerLockChange,
    );

    // Jangan teruskan klik tombol ke sistem input game.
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

  private handlePointerMove = (event: PointerEvent): void => {
    if (!isTauri()) return;

    // Kursor tidak boleh memicu tombol selama Pointer Lock aktif.
    if (document.pointerLockElement) {
      this.hide();
      return;
    }

    const nearTopRight =
      event.clientX >= window.innerWidth - 190 && event.clientY <= 55;

    const rect = this.controls.getBoundingClientRect();

    const overButtons =
      this.visible &&
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;

    if (nearTopRight || overButtons) {
      this.show();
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

  private show(): void {
    if (!isTauri() || this.visible) return;

    this.visible = true;
    this.root.classList.add("visible");

    void this.updateMaximizeButton();
  }

  private hide(): void {
    if (!this.visible) return;

    this.visible = false;
    this.root.classList.remove("visible");
  }

  private async toggleMaximize(): Promise<void> {
    try {
      await this.appWindow.toggleMaximize();
      await this.updateMaximizeButton();
    } catch (error) {
      console.error("Gagal mengubah ukuran jendela:", error);
    }
  }

  private async updateMaximizeButton(): Promise<void> {
    const maximizeButton = this.controls.querySelector(
      ".desktop-window-button.maximize",
    ) as HTMLButtonElement | null;

    if (!maximizeButton) return;

    try {
      const maximized = await this.appWindow.isMaximized();

      maximizeButton.textContent = maximized ? "❐" : "□";
      maximizeButton.title = maximized ? "Restore down" : "Maximize window";

      maximizeButton.setAttribute("aria-label", maximizeButton.title);
    } catch (error) {
      console.error("Gagal memeriksa ukuran jendela:", error);
    }
  }

  dispose(): void {
    document.removeEventListener("pointermove", this.handlePointerMove, true);

    document.removeEventListener(
      "pointerlockchange",
      this.handlePointerLockChange,
    );

    window.removeEventListener("blur", this.handleWindowBlur);

    this.root.remove();
  }
}
