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

.pimai2jyx {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M6.5833 15.25L2.75 15.25L2.75 22.25L6.5833 22.25M2.75 18.75L5.8169 18.75M10.0829 15.25L13.9161 22.25M13.9161 15.25L10.0829 22.25M21.25 15.25L17.4167 15.25L17.4167 22.25L21.25 22.25M17.4167 18.75L20.4837 18.75");
}

.tjm-92bea {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 1C14.2652 1 14.5195 1.1054 14.707 1.293L20.707 7.293C20.8946 7.4805 21 7.7348 21 8V11C21 11.5523 20.5523 12 20 12H4C3.4477 12 3 11.5523 3 11V6C3 3.2386 5.2386 1 8 1H14Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="tjm-92bea"/><path class="a8tf071ib"/><path class="pimai2jyx"/></g>`,
		"fallback": "keyline-icons:file-exe-two-tone",
	});
}

export default Component;
