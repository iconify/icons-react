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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.mo007nbsk {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M2.75 23L2.75 15.25L4.553 15.25C5.6741 15.25 6.583 16.1589 6.583 17.28C6.583 18.4011 5.6741 19.31 4.553 19.31L2.75 19.31M10.083 14.5L10.083 23M13.9163 14.5L13.9163 23M10.083 18.75L13.9163 18.75M17.417 23L17.417 15.25L19.22 15.25C20.3411 15.25 21.25 16.1589 21.25 17.28C21.25 18.4011 20.3411 19.31 19.22 19.31L17.417 19.31");
}

.zn02t1n3o {
  d: path("M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8");
}
</style><g class="gp_8x1bzb"><path class="zn02t1n3o"/><path class="mo007nbsk"/></g>`,
		"fallback": "keyline-icons:file-php-sharp",
	});
}

export default Component;
