'use client';

function detectAppleDevice(): boolean {
  if (typeof navigator === 'undefined') {
    return false;
  }

  const navWithUAData = navigator as Navigator & {
    userAgentData?: {
      platform?: string;
    };
  };

  const platform = navWithUAData.userAgentData?.platform ?? navigator.platform ?? '';
  const userAgent = navigator.userAgent ?? '';
  const isIPadOS = platform === 'MacIntel' && navigator.maxTouchPoints > 1;

  return /Mac|iPhone|iPad|iPod/i.test(platform) || /iPhone|iPad|iPod/i.test(userAgent) || isIPadOS;
}

function detectSafariBrowser(): boolean {
  if (typeof navigator === 'undefined') {
    return false;
  }

  const userAgent = navigator.userAgent ?? '';
  const hasSafariToken = /Safari/i.test(userAgent);
  const excludedBrowsers =
    /(Chrome|Chromium|CriOS|FxiOS|EdgiOS|EdgA|Edg|OPR|OPiOS|DuckDuckGo|YaBrowser|SamsungBrowser)/i;

  return hasSafariToken && !excludedBrowsers.test(userAgent);
}

export function useAppleSafari(): boolean {
  return detectAppleDevice() && detectSafariBrowser();
}
