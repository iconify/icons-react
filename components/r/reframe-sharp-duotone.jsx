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

.m7_e9ib5c {
  fill: currentColor;
  d: path("M7 3C7 2.4477 7.4477 2 8 2L16 2C16.5523 2 17 2.4477 17 3L17 21C17 21.5523 16.5523 22 16 22L8 22C7.4477 22 7 21.5523 7 21L7 3Z");
  stroke: none;
}

.mxdfkqbkr {
  stroke-opacity: 0.4;
  d: path("M5 6L2 6L2 8.5M2 10.5L2 13.5M2 15.5L2 18L5 18M19 6L22 6L22 8.5M22 10.5L22 13.5M22 15.5L22 18L19 18");
}
</style><g class="gp_8x1bzb"><path class="mxdfkqbkr"/><path class="m7_e9ib5c"/></g>`,
		"fallback": "keyline-icons:reframe-sharp-duotone",
	});
}

export default Component;
