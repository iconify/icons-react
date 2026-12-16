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
		"content": `<style>.huxc0sbav {
  fill: currentColor;
  d: path("M7 5C7 3.3431 8.3431 2 10 2L14 2C15.6569 2 17 3.3431 17 5L17 19C17 20.6569 15.6569 22 14 22L10 22C8.3431 22 7 20.6569 7 19L7 5Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.txf04-bvi {
  stroke-opacity: 0.4;
  d: path("M4 6L3 6C2.4477 6 2 6.4477 2 7L2 7.5M2 11.5L2 12.5M2 16.5L2 17C2 17.5523 2.4477 18 3 18L4 18M20 6L21 6C21.5523 6 22 6.4477 22 7L22 7.5M22 11.5L22 12.5M22 16.5L22 17C22 17.5523 21.5523 18 21 18L20 18");
}
</style><g class="nrj6p8qat"><path class="txf04-bvi"/><path class="huxc0sbav"/></g>`,
		"fallback": "keyline-icons:reframe-duotone",
	});
}

export default Component;
