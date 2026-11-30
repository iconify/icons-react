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

.kgjz1vbdg {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M22 1L22 23L20 23L20 1ZM9 12L9 16C9 16.5523 8.5523 17 8 17L3 17C2.4477 17 2 16.5523 2 16L2 8C2 7.4477 2.4477 7 3 7L8 7C8.5523 7 9 7.4477 9 8ZM18 12L18 20C18 20.5523 17.5523 21 17 21L12 21C11.4477 21 11 20.5523 11 20L11 4C11 3.4477 11.4477 3 12 3L17 3C17.5523 3 18 3.4477 18 4Z");
  stroke: none;
}

.r3oxuh4dg {
  d: path("M3 8L8 8L8 16L3 16ZM12 4L17 4L17 20L12 20ZM21 1L21 23");
}
</style><g class="gp_8x1bzb"><path class="kgjz1vbdg"/><path class="r3oxuh4dg"/></g>`,
		"fallback": "keyline-icons:align-horizontal-justify-end-sharp-two-tone",
	});
}

export default Component;
