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

.r7lsjobzv {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1ZM14 8L18.5858 8L14 3.4142L14 8Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="r7lsjobzv"/><path class="r0rdccbuf"/></g>`,
		"fallback": "keyline-icons:file-gif-sharp-fill",
	});
}

export default Component;
