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

.iot29yr1x {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M7.75 22.25L9.75 15.25L10.75 15.25L12.75 22.25M8.55 19.45L11.95 19.45M16.25 15.25L16.25 22.25");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="a8tf071ib"/><path class="iot29yr1x"/></g>`,
		"fallback": "keyline-icons:file-ai",
	});
}

export default Component;
