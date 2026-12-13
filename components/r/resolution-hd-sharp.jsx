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
		"content": `<style>.d_14q6b_g {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M5.75 7.25L5.75 16.75M10.25 7.25L10.25 16.75M5.75 12L10.25 12M13.75 8L16 8C17.2426 8 18.25 9.0074 18.25 10.25L18.25 13.75C18.25 14.9926 17.2426 16 16 16L13.75 16Z");
}

.e2k27xbdz {
  d: path("M2 4L22 4L22 20L2 20L2 4Z");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="gp_8x1bzb"><path class="e2k27xbdz"/><path class="d_14q6b_g"/></g>`,
		"fallback": "keyline-icons:resolution-hd-sharp",
	});
}

export default Component;
