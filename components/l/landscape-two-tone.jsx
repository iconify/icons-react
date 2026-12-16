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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.sij2g0b_b {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M1 8C1 5.2386 3.2386 3 6 3L18 3C20.7614 3 23 5.2386 23 8L23 16C23 18.7614 20.7614 21 18 21L6 21C3.2386 21 1 18.7614 1 16L1 8Z");
  stroke: none;
}

.whho7sbjz {
  d: path("M2 8C2 5.7909 3.7909 4 6 4L18 4C20.2091 4 22 5.7909 22 8L22 16C22 18.2091 20.2091 20 18 20L6 20C3.7909 20 2 18.2091 2 16L2 8ZM12 8C13.1046 8 14 8.8954 14 10C14 11.1046 13.1046 12 12 12C10.8954 12 10 11.1046 10 10C10 8.8954 10.8954 8 12 8ZM8 20C8 17.7909 9.7909 16 12 16C14.2091 16 16 17.7909 16 20");
}
</style><g class="nrj6p8qat"><path class="sij2g0b_b"/><path class="whho7sbjz"/></g>`,
		"fallback": "keyline-icons:landscape-two-tone",
	});
}

export default Component;
