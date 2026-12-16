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
		"content": `<style>.ej4168-df {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M11 4L22 4C22.5523 4 23 4.4477 23 5L23 22C23 22.5523 22.5523 23 22 23L5 23C4.4477 23 4 22.5523 4 22L4 12L11 12L11 4ZM10.5 13.5L8.5 13.5L8.5 16.5L10.5 16.5L10.5 13.5ZM14.5 8.5L12.5 8.5L12.5 18.5L14.5 18.5L14.5 8.5ZM18.5 10.5L16.5 10.5L16.5 16.5L18.5 16.5L18.5 10.5Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.u_95jybqu {
  d: path("M2 5L2 2L8 2L8 5M5 2L5 10M2.5 9L7.5 9");
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="ej4168-df"/><path class="u_95jybqu"/></g>`,
		"fallback": "keyline-icons:text-to-speech-sharp-fill",
	});
}

export default Component;
