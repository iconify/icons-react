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
		"content": `<style>.bi12bsetm {
  fill: none;
  fill-rule: evenodd;
}

.e4-79ebtp {
  fill: var(--svg-color--fff, #fff);
  d: path("M226.33 494.72q218.64-95.26 291.59-125.6c138.85-57.75 167.7-67.79 186.51-68.12c4.14-.07 13.39.96 19.38 5.82c5.06 4.1 6.45 9.65 7.11 13.54s1.5 12.75.84 19.68c-7.53 79.06-40.08 270.92-56.65 359.48c-7 37.47-20.8 50.03-34.17 51.26c-29.04 2.67-51.08-19.2-79.2-37.63c-44.01-28.84-68.87-46.8-111.59-74.95c-49.37-32.53-17.36-50.41 10.77-79.63c7.36-7.65 135.3-124.01 137.77-134.57c.31-1.32.6-6.24-2.33-8.84c-2.92-2.6-7.23-1.71-10.35-1q-6.62 1.5-210.9 139.4q-29.93 20.55-54.22 20.03c-17.86-.4-52.2-10.1-77.73-18.4c-31.31-10.18-56.2-15.56-54.03-32.84q1.7-13.5 37.2-27.63");
}

.lmk2kobiz {
  cx: 500px;
  cy: 500px;
  r: 500px;
}

.n-o4sdbun {
  stop-color: var(--svg-color--229ed9, #229ed9);
}

.nsiw3wb6u {
  fill: var(--svg-color--1a739f, #1a739f);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.od14k4bxt {
  stop-color: var(--svg-color--2aabee, #2aabee);
}

.v5ivq2nxc {
  fill: var(--svg-color--1a739f, #1a739f);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><defs><linearGradient id="SVGPeOrrenl" x1="500" x2="500" y1="0" y2="992.58" gradientUnits="userSpaceOnUse"><stop offset="0%" class="od14k4bxt"/><stop offset="100%" class="n-o4sdbun"/></linearGradient></defs><path class="nsiw3wb6u"/><path class="v5ivq2nxc"/><g transform="translate(11 11)scale(.019)" class="bi12bsetm"><circle fill="url(#SVGPeOrrenl)" class="lmk2kobiz"/><path class="e4-79ebtp"/></g>`,
		"fallback": "vscode-icons:folder-type-telegram-opened",
	});
}

export default Component;
