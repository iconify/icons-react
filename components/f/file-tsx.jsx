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

.p_kuzybln {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M2.75 15.25L6.5833 15.25M4.6666 15.25L4.6666 22.25M13.9158 16.533C13.6288 15.717 12.8618 15.25 11.9998 15.25C10.9459 15.25 10.0829 16.067 10.0829 17.117C10.0829 19.567 13.9158 17.933 13.9158 20.383C13.9158 21.433 13.0538 22.25 11.9998 22.25C11.1368 22.25 10.3699 21.783 10.0829 20.967M17.4167 15.25L21.25 22.25M21.25 15.25L17.4167 22.25");
}
</style><g class="nrj6p8qat"><path class="a8tf071ib"/><path class="p_kuzybln"/></g>`,
		"fallback": "keyline-icons:file-tsx",
	});
}

export default Component;
