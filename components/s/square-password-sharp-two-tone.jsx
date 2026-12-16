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

.kp3ja7bfh {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 3C2 2.4477 2.4477 2 3 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 3Z");
  stroke: none;
}

.vs7fnwa5q {
  d: path("M3 3L21 3L21 21L3 21L3 3ZM12 6L12 14M8.8823 11.8L15.1177 8.2M8.8823 8.2L15.1177 11.8M6 17L18 17");
}
</style><g class="gp_8x1bzb"><path class="kp3ja7bfh"/><path class="vs7fnwa5q"/></g>`,
		"fallback": "keyline-icons:square-password-sharp-two-tone",
	});
}

export default Component;
