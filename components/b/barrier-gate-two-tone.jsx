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
		"content": `<style>.h2ybf6bzs {
  d: path("M5 3C6.1046 3 7 3.8954 7 5L7 21L3 21L3 5C3 3.8954 3.8954 3 5 3ZM2 21L8 21M7 8L20.5 8C21.3284 8 22 8.6716 22 9.5L22 11.5C22 12.3284 21.3284 13 20.5 13L7 13M10.65 13L13.15 8M15.65 13L18.15 8");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.to3yvpqmf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 14L8 21C8 21.5523 7.5523 22 7 22L3 22C2.4477 22 2 21.5523 2 21L2 5C2 3.3431 3.3431 2 5 2C6.6569 2 8 3.3431 8 5L8 7L20.5 7C21.8807 7 23 8.1193 23 9.5L23 11.5C23 12.8807 21.8807 14 20.5 14Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="to3yvpqmf"/><path class="h2ybf6bzs"/></g>`,
		"fallback": "keyline-icons:barrier-gate-two-tone",
	});
}

export default Component;
