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

.p1dac6bsc {
  fill: currentColor;
  d: path("M17 8.5C17.8284 8.5 18.5 9.1716 18.5 10C18.5 10.8284 17.8284 11.5 17 11.5C16.1716 11.5 15.5 10.8284 15.5 10C15.5 9.1716 16.1716 8.5 17 8.5Z");
  stroke: none;
}

.p87vajb9l {
  d: path("M2 5L2 2L8 2L8 5M5 2L5 10M2.5 9L7.5 9M11 5L22 5L22 22L5 22L5 12M5 21L12 14L20 22");
}

.x2lf-hb7h {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11 4L22 4C22.5523 4 23 4.4477 23 5L23 22C23 22.5523 22.5523 23 22 23L5 23C4.4477 23 4 22.5523 4 22L4 12L11 12L11 4Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="x2lf-hb7h"/><path class="p87vajb9l"/><path class="p1dac6bsc"/></g>`,
		"fallback": "keyline-icons:text-to-image-sharp-two-tone",
	});
}

export default Component;
