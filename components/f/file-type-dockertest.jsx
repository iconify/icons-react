import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.aec35fbky {
  fill: var(--svg-color--d5eef2, #d5eef2);
  d: path("M12.62 19.18a.6.6 0 1 1-.6.6a.6.6 0 0 1 .6-.6");
}

.b8zhwq-ec {
  fill: var(--svg-color--b70909, #b70909);
  d: path("M5.91 17.72a6 6 0 0 0 .64 2.07l.2.33l.36.57q1 .1 1.8.04a9 9 0 0 0 2.7-.38a.19.19 0 1 1 .13.36l-.28.09a9 9 0 0 1-1.9.3h-.1q-.43.03-.91.03q-.51 0-1.1-.03a8 8 0 0 0 6.07 2.42c4.8 0 8.9-1.8 11.3-5.8Z");
}

.i1cu6ob9i {
  fill: var(--svg-color--d10000, #d10000);
}

.khkymubgj {
  fill: var(--svg-color--ed2929, #ed2929);
}

.micthd8xb {
  fill: var(--svg-color--ea2828, #ea2828);
  d: path("M26.32 14.01a3.3 3.3 0 0 0-1.42-2.82a3.1 3.1 0 0 0 .3 3.82a5.3 5.3 0 0 1-3.23 1.04H6.84a5.2 5.2 0 0 0 2.1 4.7a9 9 0 0 0 2.67-.4a.2.2 0 1 1 .13.36l-.28.1a9 9 0 0 1-1.9.3l-.01-.02c1.9 1 4.6 1 7.8-.24a22 22 0 0 0 9.08-6.89z");
}

.mxgj1abjv {
  d: path("M1.8.2H2V2h-.2zm-.3 0h.2V2h-.2zm-.3 0h.14V2h-.2zM.8.2H1V2H.8zM.5.2h.2V2H.5zM.2.2h.15V2h-.2zM0 0h2.18v2.18H0v-2.2z");
}

.opkhc91mp {
  fill: var(--svg-color--3a4e55, #3a4e55);
  d: path("M18.19 13.06h2.51v2.57H22a6 6 0 0 0 1.71-.3a5 5 0 0 0 .85-.37a3 3 0 0 1-.59-1.62a3.4 3.4 0 0 1 .62-2.42l.26-.3l.32.25a4 4 0 0 1 1.57 2.53a3.8 3.8 0 0 1 2.92.27l.34.2l-.18.35a3.6 3.6 0 0 1-3.65 1.74c-2.17 5.41-6.9 7.99-12.64 7.99A8 8 0 0 1 6.3 20.2l-.03-.04l-.22-.46a7.3 7.3 0 0 1-.58-3.69l.04-.38h2.14v-2.57h2.51v-2.5h5.02V8.03h3.01z");
}

.qm95inbey {
  fill: var(--svg-color--c60505, #c60505);
  d: path("M7 17.7a4.8 4.8 0 0 0 1.94 3a9 9 0 0 0 2.67-.35a.19.19 0 1 1 .13.36l-.28.09a9 9 0 0 1-1.9.3c1.9 1 4.6.96 7.8-.25a21 21 0 0 0 5.35-3.1Z");
}

.rmcmuxb6v {
  fill: var(--svg-color--efd5d5, #efd5d5);
  d: path("M12.01 21.77a5 5 0 0 1-.55-.97a9 9 0 0 1-2 .3a6 6 0 0 0 2.55.66");
}

.u7ouurkfv {
  fill: var(--svg-color--3a4e55, #3a4e55);
  d: path("m12.62 19.36l.16.03a.18.18 0 1 0 .23.23a.43.43 0 1 1-.4-.26M2 17.94h27.9c-.59-.15-1.9-.36-1.69-1.16c-1.1 1.28-3.77.9-4.44.27c-.75 1.09-5.11.67-5.42-.17c-.94 1.1-3.85 1.1-4.79 0c-.3.84-4.66 1.26-5.41.17c-.67.63-3.34 1.01-4.44-.27c.22.8-1.1 1-1.7 1.16");
}

.ur5vqrtmx {
  fill: var(--svg-color--e0c1c1, #e0c1c1);
  d: path("M14.21 23.51a5.3 5.3 0 0 1-2.75-2.71a9 9 0 0 1-2 .3l-.91.03q-.55 0-1.17-.03a8 8 0 0 0 6.15 2.42z");
}

.ybsyfj04s {
  fill: var(--svg-color--d80000, #d80000);
  d: path("M26.32 14.01a3.3 3.3 0 0 0-1.41-2.82a3.1 3.1 0 0 0 .29 3.82a5.3 5.3 0 0 1-3.23 1.04H5.88a7 7 0 0 0 .67 3.74l.18.33l.38.57q1 .07 1.83.05a9 9 0 0 0 2.67-.4a.19.19 0 1 1 .13.38l-.3.1a8 8 0 0 1-1.8.3c.01-.02-.08 0-.08 0h-.08q-.43.02-.92.01l-1.09-.02a8 8 0 0 0 6.05 2.42c5.57 0 10.28-2.47 12.37-8c1.48.15 2.9-.23 3.56-1.5a3.5 3.5 0 0 0-3.12-.01");
}
</style><defs><path id="SVGHUupTdYu" class="mxgj1abjv"/></defs><path class="opkhc91mp"/><path class="ybsyfj04s"/><path class="micthd8xb"/><path class="b8zhwq-ec"/><path class="qm95inbey"/><g class="khkymubgj"><use x="10.58" y="13.48" href="#SVGHUupTdYu"/><use x="13.09" y="10.97" href="#SVGHUupTdYu"/><use x="15.6" y="13.48" href="#SVGHUupTdYu"/><use x="15.6" y="8.46" href="#SVGHUupTdYu"/></g><g class="i1cu6ob9i"><use x="8.07" y="13.48" href="#SVGHUupTdYu"/><use x="10.58" y="10.97" href="#SVGHUupTdYu"/><use x="15.6" y="10.97" href="#SVGHUupTdYu"/><use x="18.1" y="13.48" href="#SVGHUupTdYu"/><use x="13.09" y="13.48" href="#SVGHUupTdYu"/></g><path class="aec35fbky"/><path class="u7ouurkfv"/><path class="ur5vqrtmx"/><path class="rmcmuxb6v"/>`,
		"fallback": "vscode-icons:file-type-dockertest",
	});
}

export default Component;
