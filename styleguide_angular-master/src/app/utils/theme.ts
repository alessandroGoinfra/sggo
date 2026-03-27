const STORAGE_KEY = 'goinfra-theme';

/** Aplica tema salvo ou preferência do sistema (antes do primeiro paint quando chamado cedo). */
export function initThemeFromStorage(): void {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    if (s === 'dark') document.documentElement.classList.add('dark');
    else if (s === 'light') document.documentElement.classList.remove('dark');
    else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark');
    }
  } catch {
    /* ignore */
  }
}

/** Alterna tema, persiste e atualiza o iframe de prévia, se existir. */
export function toggleThemeAndSyncIframe(): void {
  document.documentElement.classList.toggle('dark');
  try {
    localStorage.setItem(
      STORAGE_KEY,
      document.documentElement.classList.contains('dark') ? 'dark' : 'light'
    );
  } catch {
    /* ignore */
  }
  const iframe = document.querySelector<HTMLIFrameElement>('#component-preview');
  if (iframe?.contentDocument) {
    const isDark = document.documentElement.classList.contains('dark');
    iframe.contentDocument.documentElement.classList.toggle('dark', isDark);
  }
}
