export type ToastTone = 'info' | 'success' | 'error';

let toastContainer: HTMLElement | null = null;

function ensureToastRegion(): HTMLElement {
  if (toastContainer && document.body.contains(toastContainer)) {
    return toastContainer;
  }
  const region = document.createElement('div');
  region.className = 'toast-region';
  region.setAttribute('role', 'status');
  region.setAttribute('aria-live', 'polite');
  document.body.appendChild(region);
  toastContainer = region;
  return region;
}

export function showToast(message: string, tone: ToastTone = 'info'): void {
  const region = ensureToastRegion();
  const item = document.createElement('div');
  item.className = `toast-item ${tone}`;
  item.textContent = message;
  region.appendChild(item);

  window.setTimeout(() => {
    item.remove();
  }, 3200);
}

export interface ConfirmOptions {
  title: string;
  body: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
}

export function showConfirmModal(options: ConfirmOptions): Promise<boolean> {
  return new Promise((resolve) => {
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');

    const card = document.createElement('div');
    card.className = 'modal-card';

    const title = document.createElement('h3');
    title.textContent = options.title;

    const body = document.createElement('p');
    body.className = 'muted';
    body.textContent = options.body;

    const actions = document.createElement('div');
    actions.className = 'modal-actions';

    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'btn';
    cancelBtn.textContent = options.cancelLabel ?? 'Cancel';

    const confirmBtn = document.createElement('button');
    confirmBtn.type = 'button';
    confirmBtn.className = options.danger ? 'btn btn-danger' : 'btn btn-primary';
    confirmBtn.textContent = options.confirmLabel ?? 'Confirm';

    const cleanup = (result: boolean) => {
      backdrop.remove();
      resolve(result);
    };

    cancelBtn.addEventListener('click', () => cleanup(false));
    confirmBtn.addEventListener('click', () => cleanup(true));
    backdrop.addEventListener('click', (ev) => {
      if (ev.target === backdrop) cleanup(false);
    });

    actions.append(cancelBtn, confirmBtn);
    card.append(title, body, actions);
    backdrop.appendChild(card);
    document.body.appendChild(backdrop);
    confirmBtn.focus();
  });
}
