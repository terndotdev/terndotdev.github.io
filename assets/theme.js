// Runs in <head>, before the first paint, so a saved theme never flashes.
(() => {
	const root = document.documentElement;
	const system = matchMedia("(prefers-color-scheme: dark)");
	let saved = null;
	try { saved = localStorage.getItem("theme"); } catch {}
	if (saved !== "dark" && saved !== "light") saved = null;

	const isDark = () => (saved ? saved === "dark" : system.matches);

	// <picture> follows the system, so a theme picked on the page has to override its dark source.
	const syncPicture = (source) => {
		const media = saved ? (saved === "dark" ? "all" : "not all") : "(prefers-color-scheme: dark)";
		if (source.media !== media) source.media = media;
	};
	const apply = () => {
		if (saved) root.dataset.theme = saved;
		root.classList.toggle("is-dark", isDark());
		document.querySelectorAll("source[data-dark]").forEach(syncPicture);
	};

	root.classList.add("js");
	apply();
	system.addEventListener("change", apply);

	const observer = new MutationObserver((records) => {
		for (const { addedNodes } of records)
			for (const node of addedNodes)
				if (node.nodeName === "SOURCE" && "dark" in node.dataset) syncPicture(node);
	});
	observer.observe(root, { childList: true, subtree: true });
	addEventListener("DOMContentLoaded", () => {
		observer.disconnect();
		apply();
	});

	window.ternTheme = {
		toggle() {
			saved = isDark() ? "light" : "dark";
			try { localStorage.setItem("theme", saved); } catch {}
			apply();
		},
	};
})();
