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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.r0rdccbuf {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M8.3545 16.3707L8.249 16.188C7.8248 15.4529 6.9598 15.0944 6.14 15.314C5.3202 15.5335 4.7501 16.2763 4.75 17.125L4.75 20.375C4.75 21.4105 5.5895 22.25 6.625 22.25C7.6605 22.25 8.5 21.4105 8.5 20.375L8.5 19.1L6.6 19.1M12 14.5L12 23M20 15.25L15.5 15.25L15.5 23M15.5 18.75L19.25 18.75");
}

.zn02t1n3o {
  d: path("M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8");
}
</style><g class="gp_8x1bzb"><path class="zn02t1n3o"/><path class="r0rdccbuf"/></g>`,
		"fallback": "keyline-icons:file-gif-sharp",
	});
}

export default Component;
