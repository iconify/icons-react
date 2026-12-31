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
		"content": `<style>.fnnr9lbyr {
  d: path("M2 12L20 12L20 3L2 3L2 21L11 21L11 3M15 20L23 20");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.jojr99bco {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 2L20 2C20.5523 2 21 2.4477 21 3L21 12C21 12.5523 20.5523 13 20 13L12 13L12 21C12 21.5523 11.5523 22 11 22L2 22C1.4477 22 1 21.5523 1 21L1 3C1 2.4477 1.4477 2 2 2Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="jojr99bco"/><path class="fnnr9lbyr"/></g>`,
		"fallback": "keyline-icons:grid-2x2-minus-sharp-two-tone",
	});
}

export default Component;
