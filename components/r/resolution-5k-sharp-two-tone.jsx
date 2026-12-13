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
		"content": `<style>.b2ps5cbvw {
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

.t06lxmpwd {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M10.775 8L6.2 8L5.862 11.6C6.425 11.2 7.1 10.933 7.887 10.933C9.238 10.933 10.25 12 10.25 13.467C10.25 14.933 9.238 16 7.887 16C6.987 16 6.2 15.467 5.75 14.667L5.6486 14.4869M13.75 7.25L13.75 16.75M18.4495 7.7801L13.75 12.96M15.4487 11.0199L18.3513 16.1801");
}
</style><g class="gp_8x1bzb"><path class="b2ps5cbvw"/><path class="e2k27xbdz"/><path class="t06lxmpwd"/></g>`,
		"fallback": "keyline-icons:resolution-5k-sharp-two-tone",
	});
}

export default Component;
