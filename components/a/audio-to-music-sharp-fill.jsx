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

.tf_o7xthq {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13 4L22 4C22.5523 4 23 4.4477 23 5L23 22C23 22.5523 22.5523 23 22 23L5 23C4.4477 23 4 22.5523 4 22L4 10L10.33 10L13 7.33L13 4ZM14.9914 16.2L15 16.2L15 11L16.8 12.35L18 10.75L14.6 8.2C14.4269 8.0702 14.2164 8 14 8C13.4477 8 13 8.4477 13 9L13 13.1714C12.6867 13.0604 12.3494 13 11.998 13C10.3411 13 8.998 14.3431 8.998 16C8.998 17.6569 10.3411 19 11.998 19C13.5877 19 14.8885 17.7636 14.9914 16.2Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="tf_o7xthq"/><path class="m6covnlao"/></g>`,
		"fallback": "keyline-icons:audio-to-music-sharp-fill",
	});
}

export default Component;
