import { n as shouldCheckSiteEditAccess, t as rememberSiteEditAccess } from "./site-edit-links-Dnr2q6cn.js";
import { n as setupCopyValues, t as setupValidationReveal } from "./reveal-validation-D6Ok7_Mn.js";
// assets/site/edit-page.ts
/** Keep session state and administrator controls out of the public page cache and embedded previews. */
function setupEditPage() {
	if (window.top !== window || location.pathname.startsWith("/administrator")) return;
	const main = document.querySelector("main");
	if (!main) return;
	const link = document.createElement("a");
	link.className = "site-edit-page";
	link.dataset.siteEditPage = "";
	let lookup;
	function reset() {
		lookup?.abort();
		link.remove();
	}
	async function refresh() {
		reset();
		if (!shouldCheckSiteEditAccess()) return;
		const controller = new AbortController();
		lookup = controller;
		const params = new URLSearchParams({
			page: location.pathname,
			locale: document.documentElement.lang
		});
		try {
			const response = await fetch("/administrator/content/edit-link?" + params, {
				credentials: "same-origin",
				mode: "same-origin",
				redirect: "manual",
				cache: "no-store",
				headers: { Accept: "application/json" },
				signal: controller.signal
			});
			if (response.type === "opaqueredirect" || response.status === 403) {
				rememberSiteEditAccess(false);
				return;
			}
			if (response.status !== 200) return;
			const action = await response.json();
			if (controller.signal.aborted || !action || typeof action !== "object" || !("href" in action) || typeof action.href !== "string" || !/^\/administrator\/content\/[a-f0-9-]{36}\/edit\?surface=studio$/u.test(action.href) || !("label" in action) || typeof action.label !== "string" || !action.label) return;
			link.href = action.href;
			link.textContent = action.label;
			const header = document.querySelector(".site-header-inner");
			if (header) header.append(link);
			else main?.before(link);
		} catch {}
	}
	window.addEventListener("pagehide", reset);
	window.addEventListener("pageshow", (event) => {
		if (event.persisted) refresh();
	});
	window.addEventListener("storage", (event) => {
		if (event.key === "kumwe.site.edit-links" || event.key === null) refresh();
	});
	refresh();
}
// assets/site/main.ts
var toggle = document.querySelector("[data-site-navigation-toggle]");
var navigation = document.querySelector("[data-site-navigation]");
if (toggle && navigation) {
	document.documentElement.dataset.siteNavigationEnhanced = "";
	toggle.addEventListener("click", () => {
		const open = navigation.toggleAttribute("data-open");
		toggle.setAttribute("aria-expanded", String(open));
	});
}
var documentNav = document.querySelector("[data-document-nav]");
var documentSections = Array.from(document.querySelectorAll("[data-document-section][id]"));
if (documentNav && documentSections.length > 0 && "IntersectionObserver" in window) {
	const links = /* @__PURE__ */ new Map();
	for (const link of documentNav.querySelectorAll("a[href^=\"#\"]")) links.set(decodeURIComponent(link.hash.slice(1)), link);
	const setCurrent = (id) => {
		for (const [target, link] of links) if (target === id) link.setAttribute("aria-current", "location");
		else link.removeAttribute("aria-current");
	};
	const observer = new IntersectionObserver((entries) => {
		const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
		if (visible[0]) setCurrent(visible[0].target.id);
	}, { rootMargin: "-40% 0px -50% 0px" });
	for (const section of documentSections) observer.observe(section);
	if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) document.documentElement.classList.add("site-smooth-scroll");
}
setupCopyValues();
setupValidationReveal();
setupEditPage();
