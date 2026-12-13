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

.hjmk4gblv {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M3 2L11 2L11 14L3 14L3 2ZM13 2L21 2L21 14L13 14L13 2ZM3 16L21 16L21 20C21 20.5523 20.5523 21 20 21L4 21C3.4477 21 3 20.5523 3 20L3 16ZM7 7L7 11L9 11L9 7L7 7ZM15 7L15 11L17 11L17 7L15 7Z");
  stroke: none;
}

.iksh41bwu {
  d: path("M1 2L23 2M7 20L7 23M17 20L17 23");
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="hjmk4gblv"/><path class="iksh41bwu"/></g>`,
		"fallback": "keyline-icons:wardrobe-sharp-fill",
	});
}

export default Component;
