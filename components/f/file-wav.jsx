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

.jdtnks4ad {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M1.75 15.25L2.892 22.25L4.3462 17.7L5.8 22.25L6.9423 15.25M10.4421 22.25L12.0191 15.25L13.0191 15.25L14.5959 22.25M10.8441 20.466L14.1941 20.466M18.0961 15.25L20.1731 22.25L22.25 15.25");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="a8tf071ib"/><path class="jdtnks4ad"/></g>`,
		"fallback": "keyline-icons:file-wav",
	});
}

export default Component;
