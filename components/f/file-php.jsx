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

.pzt4qibcm {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M2.75 22.25L2.75 15.25L4.553 15.25C5.6741 15.25 6.583 16.1589 6.583 17.28C6.583 18.4011 5.6741 19.31 4.553 19.31L2.75 19.31M10.083 15.25L10.083 22.25M13.9163 15.25L13.9163 22.25M10.083 18.75L13.9163 18.75M17.417 22.25L17.417 15.25L19.22 15.25C20.3411 15.25 21.25 16.1589 21.25 17.28C21.25 18.4011 20.3411 19.31 19.22 19.31L17.417 19.31");
}
</style><g class="nrj6p8qat"><path class="a8tf071ib"/><path class="pzt4qibcm"/></g>`,
		"fallback": "keyline-icons:file-php",
	});
}

export default Component;
