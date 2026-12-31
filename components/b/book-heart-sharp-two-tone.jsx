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

.tfky_ltcr {
  d: path("M19 12L19 2L3 2L3 22M10 22L3 22L3 18L10 18M7 6L7 14M17 22C15.175 20.4846 13 19.1806 13 17.2361C13 16.0011 14.0745 15 15.4 15C16 15 16.537 15.2123 17 15.5833C17.463 15.2123 18 15 18.6 15C19.9255 15 21 16.0011 21 17.2361C21 19.1806 18.825 20.4846 17 22Z");
}

.zd9olacak {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 1L19 1C19.5523 1 20 1.4477 20 2L20 11C20 11.5523 19.5523 12 19 12L10 12L10 22C10 22.5523 9.5523 23 9 23L3 23C2.4477 23 2 22.5523 2 22L2 2C2 1.4477 2.4477 1 3 1Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="zd9olacak"/><path class="tfky_ltcr"/></g>`,
		"fallback": "keyline-icons:book-heart-sharp-two-tone",
	});
}

export default Component;
