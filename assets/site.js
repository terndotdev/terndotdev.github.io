document.querySelector(".theme").addEventListener("click", () => window.ternTheme.toggle());

// Which package fits this computer. null: a phone, a tablet or a system tern has no package for.
function detect() {
	const ua = navigator.userAgent;
	if (/Android|iPhone|iPad|iPod|CrOS/.test(ua)) return null;
	// iPadOS calls itself a Mac.
	if (/Macintosh/.test(ua)) return navigator.maxTouchPoints > 1 ? null : "macos";
	if (/Windows/.test(ua)) return "windows";
	if (/Ubuntu/.test(ua)) return "ubuntu";
	// A browser rarely names the distribution, so the person picks the package.
	if (/Linux/.test(ua)) return "linux";
	return null;
}

const os = detect();
const primary = document.getElementById("primary-download");
const note = document.getElementById("download-note");
const row = os && document.querySelector(`.downloads [data-os="${os}"]`);
if (os === "linux") {
	primary.querySelector("span").textContent = primary.dataset.linux;
	note.textContent = note.dataset.linux;
} else if (row) {
	primary.href = row.querySelector("a.btn").href;
	primary.querySelector("span").textContent = primary.dataset[os];
	note.textContent = note.dataset[os];
	row.classList.add("mine");
}

const menu = document.querySelector(".menu");
document.addEventListener("click", (event) => {
	if (!menu.contains(event.target) || event.target.closest(".menu a")) menu.open = false;
});
document.addEventListener("keydown", (event) => {
	if (event.key !== "Escape" || !menu.open) return;
	menu.open = false;
	menu.querySelector("summary").focus();
});
