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
		"content": `<style>.du4v-8bfi {
  d: path("M4 4L20 4L20 20L4 20ZM2.7071 21.2929L21.2929 2.7071");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.i477xac4d {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 3L20 3C20.5523 3 21 3.4477 21 4L21 20C21 20.5523 20.5523 21 20 21L4 21C3.4477 21 3 20.5523 3 20L3 4C3 3.4477 3.4477 3 4 3Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="i477xac4d"/><path class="du4v-8bfi"/></g>`,
		"fallback": "keyline-icons:square-slash-2-sharp-two-tone",
	});
}

export default Component;
