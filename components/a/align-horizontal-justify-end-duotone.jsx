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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.xc_s0qb6i {
  d: path("M22 2L22 22C22 22.5523 21.5523 23 21 23C20.4477 23 20 22.5523 20 22L20 2C20 1.4477 20.4477 1 21 1C21.5523 1 22 1.4477 22 2Z");
}

.zhdikfb4c {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 12L9 14C9 15.6569 7.6569 17 6 17L5 17C3.3431 17 2 15.6569 2 14L2 10C2 8.3431 3.3431 7 5 7L6 7C7.6569 7 9 8.3431 9 10ZM18 12L18 18C18 19.6569 16.6569 21 15 21L14 21C12.3431 21 11 19.6569 11 18L11 6C11 4.3431 12.3431 3 14 3L15 3C16.6569 3 18 4.3431 18 6Z");
}
</style><g class="cuyn6tgcc"><path class="zhdikfb4c"/><path class="xc_s0qb6i"/></g>`,
		"fallback": "keyline-icons:align-horizontal-justify-end-duotone",
	});
}

export default Component;
