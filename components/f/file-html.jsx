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

.h0cq3lb_h {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M7.35 15.25L4.75 18.75L7.35 22.25M16.65 15.25L19.25 18.75L16.65 22.25M11 22.25L13 15.25");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="a8tf071ib"/><path class="h0cq3lb_h"/></g>`,
		"fallback": "keyline-icons:file-html",
	});
}

export default Component;
