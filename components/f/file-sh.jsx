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

.v5gwtnb6c {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M10.25 16.533C9.913 15.717 9.012 15.25 8 15.25C6.763 15.25 5.75 16.067 5.75 17.117C5.75 19.567 10.25 17.933 10.25 20.383C10.25 21.433 9.238 22.25 8 22.25C6.987 22.25 6.088 21.783 5.75 20.967M13.75 15.25L13.75 22.25M18.25 15.25L18.25 22.25M13.75 18.75L18.25 18.75");
}
</style><g class="nrj6p8qat"><path class="a8tf071ib"/><path class="v5gwtnb6c"/></g>`,
		"fallback": "keyline-icons:file-sh",
	});
}

export default Component;
