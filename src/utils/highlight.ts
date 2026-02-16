import { Locator } from '@playwright/test';

export async function highlight(locator: Locator): Promise<void> {
  await locator.page().evaluate(() => {
    if (document.getElementById('__pom_highlight_style__')) {
      return;
    }

    const style = document.createElement('style');
    style.id = '__pom_highlight_style__';
    style.textContent = `
      @keyframes pomHighlightPulse {
        0% { opacity: 1; }
        50% { opacity: 0.72; }
        100% { opacity: 1; }
      }

      .__pom_highlight__ {
        outline: 3px solid rgba(255, 45, 85, 0.9) !important;
        outline-offset: 2px !important;
        animation: pomHighlightPulse .7s ease-in-out infinite !important;
      }
    `;

    document.head.appendChild(style);
  });

  await locator.evaluate((element) => {
    (element as HTMLElement).classList.add('__pom_highlight__');
  });
}
