import { Locator } from '@playwright/test';

export async function highlight(locator: Locator, durationMs = 1500): Promise<void> {
  await locator.evaluate((element, duration) => {
    const html = element as HTMLElement;
    const previousOutline = html.style.outline;
    const previousTransition = html.style.transition;

    html.style.transition = 'outline 120ms ease-in-out';
    html.style.outline = '3px solid magenta';

    setTimeout(() => {
      html.style.outline = previousOutline;
      html.style.transition = previousTransition;
    }, duration as number);
  }, durationMs);
}
