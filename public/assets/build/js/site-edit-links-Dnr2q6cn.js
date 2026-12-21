// assets/interface-standard/site-edit-links.ts
/**
* Skip the private lookup for ordinary visitors. This hint carries no identity or credential.
* Only the administrator endpoint can authorize an action for the current item.
*/
var siteEditHint = "kumwe.site.edit-links";
function rememberSiteEditAccess(enabled) {
	try {
		if (enabled) localStorage.setItem(siteEditHint, "1");
		else localStorage.removeItem(siteEditHint);
	} catch {}
}
function shouldCheckSiteEditAccess() {
	try {
		return localStorage.getItem(siteEditHint) === "1";
	} catch {
		return true;
	}
}
export { shouldCheckSiteEditAccess as n, rememberSiteEditAccess as t };
