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

.m8vf99b6p {
  d: path("M11 14H17M6 22H18");
}

.ple8_cc8j {
  fill: currentColor;
  d: path("M8 5H16C16.5523 5 17 5.4477 17 6V10C17 10.5523 16.5523 11 16 11H8C7.4477 11 7 10.5523 7 10V6C7 5.4477 7.4477 5 8 5ZM9 14C9 14.5523 8.5523 15 8 15C7.4477 15 7 14.5523 7 14C7 13.4477 7.4477 13 8 13C8.5523 13 9 13.4477 9 14Z");
  stroke: none;
}

.rje9sgbht {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 1H20C20.5523 1 21 1.4477 21 2V18C21 18.5523 20.5523 19 20 19H4C3.4477 19 3 18.5523 3 18V2C3 1.4477 3.4477 1 4 1Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="rje9sgbht"/><path class="ple8_cc8j"/><path class="m8vf99b6p"/></g>`,
		"fallback": "keyline-icons:computer-classic-sharp-duotone",
	});
}

export default Component;
