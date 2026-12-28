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
		"content": `<style>.fppz_k1uw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 10C9 9.4477 9.4477 9 10 9L22 9C22.5523 9 23 9.4477 23 10L23 22C23 22.5523 22.5523 23 22 23L10 23C9.4477 23 9 22.5523 9 22Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.vnny5lc_j {
  d: path("M10 10L22 10L22 22L10 22L10 10ZM10 4L22 4M4 10L4 22M1 10L7 10M1 22L7 22M10 1L10 7M22 1L22 7");
}
</style><g class="gp_8x1bzb"><path class="fppz_k1uw"/><path class="vnny5lc_j"/></g>`,
		"fallback": "keyline-icons:dimensions-sharp-two-tone",
	});
}

export default Component;
