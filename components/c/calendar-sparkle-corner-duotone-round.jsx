import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.c337z4bzl {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.537 21H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2.128M4 9h16M8 3v2m8-2v2m2 10c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3");
}

.cxke8imzq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M16 5a4 4 0 0 1 4 4v2.128h-.977a4 4 0 0 0-4.789 2.507a1 1 0 0 1-.599.599A4 4 0 0 0 11 18v.011c0 .703.185 1.393.537 2.001V21H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4Zm5 13c-1.01.004-2.996 1.99-3 3c-.004-1.01-1.99-2.996-3-3c1.01-.004 2.996-1.99 3-3c.004 1.01 1.99 2.996 3 3");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="cxke8imzq"/><path class="c337z4bzl"/></g>`,
		"fallback": "coolicons:calendar-sparkle-corner-duotone-round",
	});
}

export default Component;
