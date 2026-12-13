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
		"content": `<style>.arxs9di0v {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M5.7321 9.9622L5.75 9.867C5.975 8.667 6.875 8 8 8C9.238 8 10.25 9.067 10.25 10.4C10.25 11.467 9.688 12.133 8.9 12.933L5.75 16L11 16M13.75 7.25L13.75 16.75M18.4495 7.7801L13.75 12.96M15.4487 11.0199L18.3513 16.1801");
}

.b2ps5cbvw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 3L22 3C22.5523 3 23 3.4477 23 4L23 20C23 20.5523 22.5523 21 22 21L2 21C1.4477 21 1 20.5523 1 20L1 4C1 3.4477 1.4477 3 2 3Z");
  stroke: none;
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
</style><g class="gp_8x1bzb"><path class="b2ps5cbvw"/><path class="e2k27xbdz"/><path class="arxs9di0v"/></g>`,
		"fallback": "keyline-icons:resolution-2k-sharp-two-tone",
	});
}

export default Component;
