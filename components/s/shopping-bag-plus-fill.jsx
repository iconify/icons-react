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
		"content": `<style>.g-g85ac1g {
  d: path("M4.0572 7L19.9428 7M15 11C15 12.6569 13.6569 14 12 14C10.3431 14 9 12.6569 9 11M10 21L7 21C5.3431 21 4 19.6569 4 18L4 7.3333C4 7.117 4.0702 6.9064 4.2 6.7333L6.1 4.2C6.6666 3.4446 7.5557 3 8.5 3L15.5 3C16.4443 3 17.3334 3.4446 17.9 4.2L19.8 6.7333C19.9298 6.9064 20 7.117 20 7.3333L20 12M17 16L17 21M14.5 18.5L19.5 18.5");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.px5kidc7e {
  fill: currentColor;
  d: path("M4.0572 7L4.2 6.7333L6.1 4.2C6.6666 3.4446 7.5557 3 8.5 3L15.5 3C16.4443 3 17.3334 3.4446 17.9 4.2L19.8 6.7333L19.9428 7Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="px5kidc7e"/><path class="g-g85ac1g"/></g>`,
		"fallback": "keyline-icons:shopping-bag-plus-fill",
	});
}

export default Component;
