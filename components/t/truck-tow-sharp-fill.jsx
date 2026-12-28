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
		"content": `<style>.c2a4ymb-z {
  fill: currentColor;
  d: path("M14 14L2 14L2 20L5 20C5 18.8954 5.8954 18 7 18C8.1046 18 9 18.8954 9 20L14 20Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.s1bspobnc {
  d: path("M14 20L14 9L17.8284 9L22 13.1716L22 20L19 20M14 14L2 14L2 20L5 20M9 20L15 20M9 20C9 21.1046 8.1046 22 7 22C5.8954 22 5 21.1046 5 20C5 18.8954 5.8954 18 7 18C8.1046 18 9 18.8954 9 20ZM19 20C19 21.1046 18.1046 22 17 22C15.8954 22 15 21.1046 15 20C15 18.8954 15.8954 18 17 18C18.1046 18 19 18.8954 19 20ZM14 12L7 2L7 7.4C7 8.7807 5.8807 9.9 4.5 9.9C3.1193 9.9 2 8.7807 2 7.4L2 5.6");
}
</style><g class="gp_8x1bzb"><path class="c2a4ymb-z"/><path class="s1bspobnc"/></g>`,
		"fallback": "keyline-icons:truck-tow-sharp-fill",
	});
}

export default Component;
