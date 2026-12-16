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
		"content": `<style>.ef5bkccfv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 4L22 4C22.5523 4 23 4.4477 23 5L23 22C23 22.5523 22.5523 23 22 23L5 23C4.4477 23 4 22.5523 4 22L4 10L13 10L13 4Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.m6covnlao {
  d: path("M2 2.5L2 6.5M6 1L6 8M10 2.5L10 6.5");
}

.z7i4og1ps {
  fill: currentColor;
  d: path("M17 8.5C17.8284 8.5 18.5 9.1716 18.5 10C18.5 10.8284 17.8284 11.5 17 11.5C16.1716 11.5 15.5 10.8284 15.5 10C15.5 9.1716 16.1716 8.5 17 8.5ZM6 21L13 14L20 21L6 21Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="ef5bkccfv"/><path class="z7i4og1ps"/><path class="m6covnlao"/></g>`,
		"fallback": "keyline-icons:audio-to-image-sharp-duotone",
	});
}

export default Component;
