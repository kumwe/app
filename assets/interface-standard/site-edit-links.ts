/**
 * Skip the private lookup for ordinary visitors. This hint carries no identity or credential.
 * Only the administrator endpoint can authorize an action for the current item.
 */
export const siteEditHint = 'kumwe.site.edit-links';

export function rememberSiteEditAccess(enabled: boolean): void {
  try {
    if (enabled) localStorage.setItem(siteEditHint, '1');
    else localStorage.removeItem(siteEditHint);
  } catch {
    // Storage is optional. The public site can still check the administrator endpoint.
  }
}

export function shouldCheckSiteEditAccess(): boolean {
  try {
    return localStorage.getItem(siteEditHint) === '1';
  } catch {
    return true;
  }
}
