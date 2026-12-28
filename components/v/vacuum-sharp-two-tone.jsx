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

.hr3o0ebyk {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11 20L15.5351 20C16.2267 21.1956 17.5194 22 19 22C21.2092 22 23 20.2092 23 18L23 11C23 10.4477 22.5523 10 22 10L11 10C10.4477 10 10 10.4477 10 11L10 19C10 19.5523 10.4477 20 11 20Z");
  stroke: none;
}

.ovab7kmjr {
  d: path("M1 21L8 21M4.5 21L8.5 6C8.9177 4.4335 9.9551 3 11.5 3C13.433 3 15 4.567 15 6.5C15 8.0139 14.8323 9.5231 14.5 11M22 18C22 19.6569 20.6569 21 19 21C17.3431 21 16 19.6569 16 18C16 16.3431 17.3431 15 19 15C20.6569 15 22 16.3431 22 18ZM16.17 19L11 19L11 11L22 11L22 18");
}
</style><g class="gp_8x1bzb"><path class="hr3o0ebyk"/><path class="ovab7kmjr"/></g>`,
		"fallback": "keyline-icons:vacuum-sharp-two-tone",
	});
}

export default Component;
