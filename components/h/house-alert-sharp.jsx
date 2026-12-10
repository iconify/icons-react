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

.k6yv4ybxk {
  d: path("M2.6141 12.0785L3 11.7782L13 3.9963L13.3859 4.2966M5 10.2218L5 22L21 22L21 12L21 11M10 22L10 19C10 17.3431 11.3431 16 13 16C14.6569 16 16 17.3431 16 19L16 22M19 1L19 5");
}

.pln_cgbsy {
  fill: currentColor;
  d: path("M20 8C20 8.5523 19.5523 9 19 9C18.4477 9 18 8.5523 18 8C18 7.4477 18.4477 7 19 7C19.5523 7 20 7.4477 20 8Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="k6yv4ybxk"/><path class="pln_cgbsy"/></g>`,
		"fallback": "keyline-icons:house-alert-sharp",
	});
}

export default Component;
