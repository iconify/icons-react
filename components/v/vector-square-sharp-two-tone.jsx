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

.tg92otb1d {
  d: path("M2 2L7 2L7 7L2 7L2 2ZM17 2L22 2L22 7L17 7L17 2ZM17 17L22 17L22 22L17 22L17 17ZM2 17L7 17L7 22L2 22L2 17ZM7 4.5L17 4.5M19.5 7L19.5 17M17 19.5L7 19.5M4.5 17L4.5 7");
}

.wz1ypw1-u {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 1L7 1C7.5523 1 8 1.4477 8 2L8 7C8 7.5523 7.5523 8 7 8L2 8C1.4477 8 1 7.5523 1 7L1 2C1 1.4477 1.4477 1 2 1ZM17 1L22 1C22.5523 1 23 1.4477 23 2L23 7C23 7.5523 22.5523 8 22 8L17 8C16.4477 8 16 7.5523 16 7L16 2C16 1.4477 16.4477 1 17 1ZM17 16L22 16C22.5523 16 23 16.4477 23 17L23 22C23 22.5523 22.5523 23 22 23L17 23C16.4477 23 16 22.5523 16 22L16 17C16 16.4477 16.4477 16 17 16ZM2 16L7 16C7.5523 16 8 16.4477 8 17L8 22C8 22.5523 7.5523 23 7 23L2 23C1.4477 23 1 22.5523 1 22L1 17C1 16.4477 1.4477 16 2 16Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="wz1ypw1-u"/><path class="tg92otb1d"/></g>`,
		"fallback": "keyline-icons:vector-square-sharp-two-tone",
	});
}

export default Component;
