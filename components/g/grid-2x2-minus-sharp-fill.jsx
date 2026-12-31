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

.n7sq4abaq {
  d: path("M15 20L23 20");
}

.n8wkqnbnz {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M2 2L20 2C20.5523 2 21 2.4477 21 3L21 12C21 12.5523 20.5523 13 20 13L12 13L12 21C12 21.5523 11.5523 22 11 22L2 22C1.4477 22 1 21.5523 1 21L1 3C1 2.4477 1.4477 2 2 2ZM3 4L3 11L10 11L10 4Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="n8wkqnbnz"/><path class="n7sq4abaq"/></g>`,
		"fallback": "keyline-icons:grid-2x2-minus-sharp-fill",
	});
}

export default Component;
