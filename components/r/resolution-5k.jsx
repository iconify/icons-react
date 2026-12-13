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
		"content": `<style>.mhpxowbmr {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M10.025 8L6.2 8L5.862 11.6C6.425 11.2 7.1 10.933 7.887 10.933C9.238 10.933 10.25 12 10.25 13.467C10.25 14.933 9.238 16 7.887 16C6.987 16 6.2 15.467 5.75 14.667M13.75 8L13.75 16M18.25 8L13.75 12.96M15.55 11.2L18.25 16");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ran_cgbqr {
  d: path("M5 4H19C20.6569 4 22 5.3431 22 7V17C22 18.6569 20.6569 20 19 20H5C3.3431 20 2 18.6569 2 17V7C2 5.3431 3.3431 4 5 4Z");
}
</style><g class="nrj6p8qat"><path class="ran_cgbqr"/><path class="mhpxowbmr"/></g>`,
		"fallback": "keyline-icons:resolution-5k",
	});
}

export default Component;
