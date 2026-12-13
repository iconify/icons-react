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
		"content": `<style>.d-lofsxcj {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M5.7475 7.25L5.7475 13.6L10.9975 13.6M9.1225 7.25L9.1225 16.75M13.7475 7.25L13.7475 16.75M18.447 7.7801L13.7475 12.96M15.4462 11.0199L18.3488 16.1801");
}

.e2k27xbdz {
  d: path("M2 4L22 4L22 20L2 20L2 4Z");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="gp_8x1bzb"><path class="e2k27xbdz"/><path class="d-lofsxcj"/></g>`,
		"fallback": "keyline-icons:resolution-4k-sharp",
	});
}

export default Component;
