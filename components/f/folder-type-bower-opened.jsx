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
		"content": `<style>.c0x3klbot {
  fill: var(--svg-color--2baf2b, #2baf2b);
  d: path("M20.3 24.04v.02l-.34-.82c.51.73 2.07.35 1.98-.3c.77.58 2.34-.1 1.98-.9c.78.36 1.65-.36 1.45-.68l2.96.6a1.5 1.5 0 0 1-1.76.53c.49.66-.45 1.45-1.76 1.01c.28.65-.88 1.23-2.21.56c.02.64-1.65.72-2.3 0m2.6-3.27c1.51.11 4.02.33 5.58.55c-.11-.5-.38-.64-1.22-.87c-.9.1-3.2.32-4.36.32");
}

.cht8m1u2n {
  fill: var(--svg-color--ffcc2f, #ffcc2f);
  d: path("M21.95 22.94c.76.58 2.33-.1 1.98-.9c.76.36 1.64-.36 1.44-.68c-1.54-.3-3.17-.6-3.53-.64l1.05.07a53 53 0 0 0 4.37-.32a44 44 0 0 0-6.53-1.05a3 3 0 0 1-.59.63c-.9 1.92-2.55 3.2-4.36 3.2a6 6 0 0 1-1.8-.3c-.39.44-2.15.78-3.6.07a7.3 7.3 0 0 0 6.69 4.43c2.46 0 3.54-2.51 3.3-3.17c-.05-.16-.28-.7-.41-1.04c.5.73 2.06.35 1.98-.3");
}

.ds-_dcbla {
  fill: var(--svg-color--ffcc2f, #ffcc2f);
  d: path("M15.19 16.17a1.83 1.83 0 1 0 3.66 0a1.83 1.83 0 1 0-3.66 0");
}

.phs0hlpln {
  fill: var(--svg-color--db897b, #db897b);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.r0ti80but {
  fill: var(--svg-color--00acee, #00acee);
  d: path("M23.94 15.93a8 8 0 0 1 1.65-2.37a4.3 4.3 0 0 0-1.93 2.18a7 7 0 0 0-.67-.38a4.4 4.4 0 0 1 3.6-2.49c-1.05.96-.68 2.94-1.55 3.98a11 11 0 0 0-1.1-.93m-.68 1.42l.04-.43a4 4 0 0 0-.63-.08a2 2 0 0 0 .23.91a3.3 3.3 0 0 0 1.7-.48a6 6 0 0 0-1.16-.32l-.18.37z");
}

.s9wk4_b1g {
  fill: var(--svg-color--db897b, #db897b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.srxz6qf5o {
  fill: var(--svg-color--fff, #fff);
  d: path("M16.38 15.69a.64.4 0 1 0 1.27 0a.64.4 0 1 0-1.27 0");
}

.vmp-35kiq {
  fill: var(--svg-color--cecece, #cecece);
  d: path("M20.45 17.89a8 8 0 0 1 1.69-.74l-.03-.24c-.47.11-1.35.49-1.85-.03c1.06.32 1.59-.29 2.38-.29a5 5 0 0 1 1.65.34a5.6 5.6 0 0 0-3.52-1.57a2.5 2.5 0 0 0-.31 2.53");
}

.y38vtbcln {
  fill: var(--svg-color--543729, #543729);
  d: path("M29.49 20.45c-1.07-1.04-6.47-1.68-8.17-1.88a5 5 0 0 0 .2-.6a7 7 0 0 1 .75-.27l.26.62c3.42.1 3.6-2.55 3.75-3.27a4 4 0 0 1 1.3-2.64c-1.75-.51-4.27.79-5.11 2.72a5 5 0 0 0-.95-.25a4.6 4.6 0 0 0-4.48-3.45a8.36 8.36 0 0 0-8.14 8.66c0 4.57 3.12 8.58 4.89 8.58a1.7 1.7 0 0 0 1.59-1.1c.13.36.52 1.47.66 1.74c.2.42 1.09.78 1.49.35a1.44 1.44 0 0 0 1.93-.3a1.43 1.43 0 0 0 1.85-1.07c.48-.02.72-.69.61-1.23a14 14 0 0 0-1.22-2.29c.63.52 2.25.66 2.44 0c1.02.8 2.62.37 2.74-.27c1.24.32 2.67-.39 2.44-1.25c1.99-.13 1.74-2.26 1.18-2.79");
}

.yem6tnb_i {
  fill: var(--svg-color--543729, #543729);
  d: path("M15.92 16.17a1.1 1.1 0 1 0 2.19 0a1.1 1.1 0 1 0-2.19 0");
}

.z_t432b1t {
  fill: var(--svg-color--ef5734, #ef5734);
  d: path("M14 22.94a6 6 0 0 0 1.8.3c1.8 0 3.44-1.28 4.35-3.19a5.6 5.6 0 0 1-3.65 1.04a5.7 5.7 0 0 0 3.72-2.36a3.15 3.15 0 0 1 .33-3.94a3.7 3.7 0 0 0-3.5-2.46c-3.96 0-7.25 3.31-7.25 7.76a8 8 0 0 0 .59 2.92c1.44.71 3.2.38 3.61-.07");
}
</style><path class="s9wk4_b1g"/><path class="phs0hlpln"/><path class="y38vtbcln"/><path class="r0ti80but"/><path class="c0x3klbot"/><path class="cht8m1u2n"/><path class="vmp-35kiq"/><path class="z_t432b1t"/><path class="ds-_dcbla"/><path class="yem6tnb_i"/><path class="srxz6qf5o"/>`,
		"fallback": "vscode-icons:folder-type-bower-opened",
	});
}

export default Component;
