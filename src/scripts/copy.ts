// Copy buttons: a tick for 1.5 seconds, and a spoken "Copied".
const said = document.createElement('div');
said.className = 'sr';
said.setAttribute('role', 'status');
document.body.append(said);

const timers = new WeakMap<Element, number>();

async function write(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // No clipboard access, such as on a plain http page.
    const from = document.activeElement;
    const area = document.createElement('textarea');
    area.value = text;
    area.className = 'sr';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    if (from instanceof HTMLElement) from.focus({ preventScroll: true });
    return ok;
  }
}

for (const button of document.querySelectorAll<HTMLButtonElement>('[data-copy]')) {
  button.addEventListener('click', async () => {
    if (!(await write(button.dataset.copy ?? ''))) return;
    button.dataset.copied = '';
    said.textContent = 'Copied';
    clearTimeout(timers.get(button));
    timers.set(
      button,
      window.setTimeout(() => {
        delete button.dataset.copied;
        said.textContent = '';
      }, 1500),
    );
  });
}
