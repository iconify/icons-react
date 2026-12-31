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

.li281lb3p {
  d: path("M15.7071 5.7071L18 8L22.2929 3.7071");
}

.rm2ysj11c {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 4.618L13 8C13 8.5523 12.5523 9 12 9L5 9L5 20L19 20L19 12L21 12L21 13.5L23 13.5L23 15.5L21 15.5L21 21C21 21.5523 20.5523 22 20 22L4 22C3.4477 22 3 21.5523 3 21L3 15.5L1 15.5L1 13.5L3 13.5L3 8C3 7.4477 3.4477 7 4 7L11 7L11 4.618C10.6931 4.3434 10.5 3.9442 10.5 3.5C10.5 2.6716 11.1716 2 12 2C12.8284 2 13.5 2.6716 13.5 3.5C13.5 3.9442 13.3069 4.3434 13 4.618ZM10 11L10 14L8 14L8 11ZM16 11L16 14L14 14L14 11ZM8 16L16 16L16 18L8 18Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="rm2ysj11c"/><path class="li281lb3p"/></g>`,
		"fallback": "keyline-icons:bot-check-sharp-duotone",
	});
}

export default Component;
