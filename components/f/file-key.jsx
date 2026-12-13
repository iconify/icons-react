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

.bpnfq2byj {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M2.75 15.25L2.75 22.25M6.5833 15.25L2.75 19.59M4.283 18.05L6.5833 22.25M13.9161 15.25L10.0829 15.25L10.0829 22.25L13.9161 22.25M10.0829 18.75L13.1498 18.75M17.4167 15.25L19.3334 18.75L21.25 15.25M19.3334 18.75L19.3334 22.25");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="a8tf071ib"/><path class="bpnfq2byj"/></g>`,
		"fallback": "keyline-icons:file-key",
	});
}

export default Component;
