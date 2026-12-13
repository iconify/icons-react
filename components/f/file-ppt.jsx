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

.zsdfecc_v {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M2.75 22.25L2.75 15.25L4.553 15.25C5.6741 15.25 6.5829 16.1589 6.5829 17.28C6.5829 18.4011 5.6741 19.31 4.553 19.31L2.75 19.31M10.0829 22.25L10.0829 15.25L11.8858 15.25C13.007 15.25 13.9158 16.1589 13.9158 17.28C13.9158 18.4011 13.007 19.31 11.8858 19.31L10.0829 19.31M17.4167 15.25L21.25 15.25M19.3334 15.25L19.3334 22.25");
}
</style><g class="nrj6p8qat"><path class="a8tf071ib"/><path class="zsdfecc_v"/></g>`,
		"fallback": "keyline-icons:file-ppt",
	});
}

export default Component;
