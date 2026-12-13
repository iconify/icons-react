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
		"content": `<style>.ef2_q-brl {
  d: path("M1 2L23 2");
}

.ey4kcla_w {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 2L21 2L21 20C21 20.5523 20.5523 21 20 21L4 21C3.4477 21 3 20.5523 3 20L3 2Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zcp69u93x {
  fill: currentColor;
  d: path("M11 2L13 2L13 14L21 14L21 16L3 16L3 14L11 14L11 2ZM7 7L9 7L9 11L7 11L7 7ZM15 7L17 7L17 11L15 11L15 7ZM6 21L8 21L8 23L6 23L6 21ZM16 21L18 21L18 23L16 23L16 21Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="ey4kcla_w"/><path class="zcp69u93x"/><path class="ef2_q-brl"/></g>`,
		"fallback": "keyline-icons:wardrobe-sharp-duotone",
	});
}

export default Component;
