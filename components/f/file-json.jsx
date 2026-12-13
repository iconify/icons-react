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

.oubzd7g3x {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M8 15.25C7 15.25 6.5 15.75 6.5 16.5L6.5 17.75C6.5 18.3 5.75 18.75 4.75 18.75C5.75 18.75 6.5 19.2 6.5 19.75L6.5 21C6.5 21.75 7 22.25 8 22.25M16 15.25C17 15.25 17.5 15.75 17.5 16.5L17.5 17.75C17.5 18.3 18.25 18.75 19.25 18.75C18.25 18.75 17.5 19.2 17.5 19.75L17.5 21C17.5 21.75 17 22.25 16 22.25");
}
</style><g class="nrj6p8qat"><path class="a8tf071ib"/><path class="oubzd7g3x"/></g>`,
		"fallback": "keyline-icons:file-json",
	});
}

export default Component;
