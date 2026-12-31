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

.rtv-s8bem {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21 12L21 21C21 21.5523 20.5523 22 20 22L2 22C1.4477 22 1 21.5523 1 21L1 3C1 2.4477 1.4477 2 2 2L10 2L10 11L20 11C20.5523 11 21 11.4477 21 12Z");
  stroke: none;
}

.v65su8bex {
  d: path("M2 12L20 12L20 21L2 21L2 3L10 3M7 3L7 21M15 12L15 21M2 7.5L7 7.5M2 16.5L7 16.5M15 16.5L20 16.5M15 4L23 4");
}
</style><g class="gp_8x1bzb"><path class="rtv-s8bem"/><path class="v65su8bex"/></g>`,
		"fallback": "keyline-icons:film-minus-sharp-two-tone",
	});
}

export default Component;
