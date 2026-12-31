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
		"content": `<style>.ego9jub_k {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M16.5 5L21 5C21.5523 5 22 5.4477 22 6L22 18C22 18.5523 21.5523 19 21 19L3 19C2.4477 19 2 18.5523 2 18L2 6C2 5.4477 2.4477 5 3 5L7.5 5L7.5 2C7.5 1.4477 7.9477 1 8.5 1L15.5 1C16.0523 1 16.5 1.4477 16.5 2Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.i16dsmbxg {
  d: path("M12 15L12 10M8.7071 13.2929L12 10L15.2929 13.2929M2 22L22 22M8.5 6L3 6L3 18L21 18L21 6L15.5 6M8.5 6L8.5 2L15.5 2L15.5 6M8.5 6L15.5 6");
}
</style><g class="gp_8x1bzb"><path class="ego9jub_k"/><path class="i16dsmbxg"/></g>`,
		"fallback": "keyline-icons:briefcase-arrow-up-sharp-two-tone",
	});
}

export default Component;
