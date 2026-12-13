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
		"content": `<style>.a8tf071ib {
  d: path("M4 11V6C4 3.79086 5.79086 2 8 2H14L20 8V11M14 2V5C14 6.65685 15.3431 8 17 8H20");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.uz5mms6xg {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M1.75 22.25L1.75 15.25L4.3462 19.59L6.9423 15.25L6.9423 22.25M10.442 22.25L10.442 15.25L12.566 15.25C13.6871 15.25 14.596 16.1589 14.596 17.28C14.596 18.4011 13.6871 19.31 12.566 19.31L10.442 19.31M18.096 15.25L18.096 20.15L22.25 20.15M21.211 15.25L21.211 22.25");
}
</style><g class="nrj6p8qat"><path class="a8tf071ib"/><path class="uz5mms6xg"/></g>`,
		"fallback": "keyline-icons:file-mp4",
	});
}

export default Component;
