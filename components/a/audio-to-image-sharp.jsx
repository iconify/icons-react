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

.ul_mb-khi {
  d: path("M13 5L22 5L22 22L5 22L5 10M5 22L13 14L21 22M2 2.5L2 6.5M6 1L6 8M10 2.5L10 6.5");
}
</style><g class="gp_8x1bzb"><path class="ul_mb-khi"/><path class="p1dac6bsc"/></g>`,
		"fallback": "keyline-icons:audio-to-image-sharp",
	});
}

export default Component;
