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

.lzbz-l0ae {
  d: path("M7 7L17 7L17 17L7 17L7 7ZM7 1L7 4M7 20L7 23M1 7L4 7M20 7L23 7M17 1L17 4M17 20L17 23M1 17L4 17M20 17L23 17");
}

.vxtehnp1i {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 7C6 6.4477 6.4477 6 7 6L17 6C17.5523 6 18 6.4477 18 7L18 17C18 17.5523 17.5523 18 17 18L7 18C6.4477 18 6 17.5523 6 17L6 7Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="vxtehnp1i"/><path class="lzbz-l0ae"/></g>`,
		"fallback": "keyline-icons:crop-marks-sharp-two-tone",
	});
}

export default Component;
