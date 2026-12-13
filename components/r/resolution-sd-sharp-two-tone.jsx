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

.e3_p_vaze {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M10.3021 9.6043L10.2525 9.467C9.9155 8.533 9.0145 8 8.0025 8C6.7655 8 5.7525 8.933 5.7525 10.133C5.7525 12.933 10.2525 11.067 10.2525 13.867C10.2525 15.067 9.2405 16 8.0025 16C6.9895 16 6.0905 15.467 5.7525 14.533L5.7027 14.3955M13.7525 8L16.0025 8C17.2451 8 18.2525 9.0074 18.2525 10.25L18.2525 13.75C18.2525 14.9926 17.2451 16 16.0025 16L13.7525 16Z");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="gp_8x1bzb"><path class="b2ps5cbvw"/><path class="e2k27xbdz"/><path class="e3_p_vaze"/></g>`,
		"fallback": "keyline-icons:resolution-sd-sharp-two-tone",
	});
}

export default Component;
