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
		"content": `<style>.bj1j-6ezj {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 12L13 18C13 19.6569 11.6569 21 10 21L9 21C7.3431 21 6 19.6569 6 18L6 6C6 4.3431 7.3431 3 9 3L10 3C11.6569 3 13 4.3431 13 6ZM22 12L22 14C22 15.6569 20.6569 17 19 17L18 17C16.3431 17 15 15.6569 15 14L15 10C15 8.3431 16.3431 7 18 7L19 7C20.6569 7 22 8.3431 22 10Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.nz7sy0btm {
  d: path("M4 2L4 22C4 22.5523 3.5523 23 3 23C2.4477 23 2 22.5523 2 22L2 2C2 1.4477 2.4477 1 3 1C3.5523 1 4 1.4477 4 2Z");
}
</style><g class="cuyn6tgcc"><path class="bj1j-6ezj"/><path class="nz7sy0btm"/></g>`,
		"fallback": "keyline-icons:align-horizontal-justify-start-duotone",
	});
}

export default Component;
