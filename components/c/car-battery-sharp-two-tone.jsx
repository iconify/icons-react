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

.hv0_rkk_i {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 7L22 7C22.5523 7 23 7.4477 23 8L23 20C23 20.5523 22.5523 21 22 21L2 21C1.4477 21 1 20.5523 1 20L1 8C1 7.4477 1.4477 7 2 7L5 7L5 6L5 4C5 3.4477 5.4477 3 6 3L10 3C10.5523 3 11 3.4477 11 4L11 7L12 7L13 7L13 6L13 4C13 3.4477 13.4477 3 14 3L18 3C18.5523 3 19 3.4477 19 4Z");
  stroke: none;
}

.udrnw0n9n {
  d: path("M2 8L22 8L22 20L2 20ZM6 8L6 4L10 4L10 8M14 8L14 4L18 4L18 8M8 11L8 17M5 14L11 14M13 14L19 14");
}
</style><g class="gp_8x1bzb"><path class="hv0_rkk_i"/><path class="udrnw0n9n"/></g>`,
		"fallback": "keyline-icons:car-battery-sharp-two-tone",
	});
}

export default Component;
