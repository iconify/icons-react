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
		"content": `<style>.ar_6bccnr {
  d: path("M2 12L18 12C19.1046 12 20 11.1046 20 10L20 6C20 4.3431 18.6569 3 17 3L5 3C3.3431 3 2 4.3431 2 6L2 18C2 19.6569 3.3431 21 5 21L9 21C10.1046 21 11 20.1046 11 19L11 3M16 20L22 20");
}

.l8faedczv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 2L17 2C19.2091 2 21 3.7909 21 6L21 10C21 11.6569 19.6569 13 18 13L12 13L12 19C12 20.6569 10.6569 22 9 22L5 22C2.7909 22 1 20.2091 1 18L1 6C1 3.7909 2.7909 2 5 2Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="l8faedczv"/><path class="ar_6bccnr"/></g>`,
		"fallback": "keyline-icons:grid-2x2-minus-two-tone",
	});
}

export default Component;
