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

.ok-fq-vay {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M10.25 15.25L10.25 20C10.25 21.2426 9.2426 22.25 8 22.25C6.7574 22.25 5.75 21.2426 5.75 20M18.25 16.533C17.913 15.717 17.012 15.25 16 15.25C14.762 15.25 13.75 16.067 13.75 17.117C13.75 19.567 18.25 17.933 18.25 20.383C18.25 21.433 17.238 22.25 16 22.25C14.988 22.25 14.088 21.783 13.75 20.967");
}
</style><g class="nrj6p8qat"><path class="a8tf071ib"/><path class="ok-fq-vay"/></g>`,
		"fallback": "keyline-icons:file-js",
	});
}

export default Component;
