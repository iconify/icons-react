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

.uad6iixko {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M4.6666 15.25C5.7252 15.25 6.5833 16.1081 6.5833 17.1667L6.5833 20.3333C6.5833 21.3919 5.7252 22.25 4.6666 22.25C3.6081 22.25 2.75 21.3919 2.75 20.3333L2.75 17.1667C2.75 16.1081 3.6081 15.25 4.6666 15.25ZM10.0829 15.25L13.9161 15.25M11.9995 15.25L11.9995 22.25M21.25 15.25L17.4167 15.25L17.4167 22.25M17.4167 18.75L20.4837 18.75");
}
</style><g class="nrj6p8qat"><path class="a8tf071ib"/><path class="uad6iixko"/></g>`,
		"fallback": "keyline-icons:file-otf",
	});
}

export default Component;
