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

.m6covnlao {
  d: path("M2 2.5L2 6.5M6 1L6 8M10 2.5L10 6.5");
}

.uknks2d5y {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13 4L22 4C22.5523 4 23 4.4477 23 5L23 22C23 22.5523 22.5523 23 22 23L5 23C4.4477 23 4 22.5523 4 22L4 10L10.33 10L13 7.33L13 4ZM11 10.9L11 16.1L16 13.5L11 10.9Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="uknks2d5y"/><path class="m6covnlao"/></g>`,
		"fallback": "keyline-icons:audio-to-video-sharp-fill",
	});
}

export default Component;
