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
		"content": `<style>.fwv99fbfa {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 7C3.3431 7 2 8.3431 2 10L2 14C2 15.6569 3.3431 17 5 17L19 17C20.6569 17 22 15.6569 22 14L22 10C22 8.3431 20.6569 7 19 7L5 7Z");
  stroke: none;
}

.iqy6kpz4s {
  d: path("M5 8C3.8954 8 3 8.8954 3 10L3 14C3 15.1046 3.8954 16 5 16L19 16C20.1046 16 21 15.1046 21 14L21 10C21 8.8954 20.1046 8 19 8L5 8ZM6 4L6 3C6 2.4477 6.4477 2 7 2L7.5 2M11.5 2L12.5 2M16.5 2L17 2C17.5523 2 18 2.4477 18 3L18 4M6 20L6 21C6 21.5523 6.4477 22 7 22L7.5 22M11.5 22L12.5 22M16.5 22L17 22C17.5523 22 18 21.5523 18 21L18 20");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="fwv99fbfa"/><path class="iqy6kpz4s"/></g>`,
		"fallback": "keyline-icons:reframe-vertical-two-tone",
	});
}

export default Component;
