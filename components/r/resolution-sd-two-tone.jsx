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
		"content": `<style>.cv6u55bpb {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M10.25 9.467C9.913 8.533 9.012 8 8 8C6.763 8 5.75 8.933 5.75 10.133C5.75 12.933 10.25 11.067 10.25 13.867C10.25 15.067 9.238 16 8 16C6.987 16 6.088 15.467 5.75 14.533M13.75 8L16 8C17.2426 8 18.25 9.0074 18.25 10.25L18.25 13.75C18.25 14.9926 17.2426 16 16 16L13.75 16Z");
}

.g7_7bto6o {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 3H19C21.2091 3 23 4.7909 23 7V17C23 19.2091 21.2091 21 19 21H5C2.7909 21 1 19.2091 1 17V7C1 4.7909 2.7909 3 5 3Z");
  stroke: none;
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
</style><g class="nrj6p8qat"><path class="g7_7bto6o"/><path class="ran_cgbqr"/><path class="cv6u55bpb"/></g>`,
		"fallback": "keyline-icons:resolution-sd-two-tone",
	});
}

export default Component;
