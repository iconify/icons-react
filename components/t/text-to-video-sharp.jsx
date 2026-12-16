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
		"content": `<style>.f_of1cj-q {
  d: path("M2 5L2 2L8 2L8 5M5 2L5 10M2.5 9L7.5 9M11 5L22 5L22 22L5 22L5 12");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.kqg2s64li {
  fill: currentColor;
  d: path("M11 10.9L16 13.5L11 16.1L11 10.9Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="f_of1cj-q"/><path class="kqg2s64li"/></g>`,
		"fallback": "keyline-icons:text-to-video-sharp",
	});
}

export default Component;
