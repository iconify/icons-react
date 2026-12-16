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
		"content": `<style>.p8763fbhz {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 6L7.5 6L9.0001 4L14.9999 4L16.5 6L22 6L22 20L2 20L2 6ZM12 9L12 17M8 13L16 13");
}
</style><path class="p8763fbhz"/>`,
		"fallback": "keyline-icons:camera-plus-sharp",
	});
}

export default Component;
