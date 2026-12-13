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

.tjm-92bea {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 1C14.2652 1 14.5195 1.1054 14.707 1.293L20.707 7.293C20.8946 7.4805 21 7.7348 21 8V11C21 11.5523 20.5523 12 20 12H4C3.4477 12 3 11.5523 3 11V6C3 3.2386 5.2386 1 8 1H14Z");
  stroke: none;
}

.zsdfecc_v {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M2.75 22.25L2.75 15.25L4.553 15.25C5.6741 15.25 6.5829 16.1589 6.5829 17.28C6.5829 18.4011 5.6741 19.31 4.553 19.31L2.75 19.31M10.0829 22.25L10.0829 15.25L11.8858 15.25C13.007 15.25 13.9158 16.1589 13.9158 17.28C13.9158 18.4011 13.007 19.31 11.8858 19.31L10.0829 19.31M17.4167 15.25L21.25 15.25M19.3334 15.25L19.3334 22.25");
}
</style><g class="nrj6p8qat"><path class="tjm-92bea"/><path class="a8tf071ib"/><path class="zsdfecc_v"/></g>`,
		"fallback": "keyline-icons:file-ppt-two-tone",
	});
}

export default Component;
