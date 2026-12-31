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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.gf3pqxbud {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 8h18l-.781 6.248A2 2 0 0 1 18.234 16h-1.672a2 2 0 0 1-1.941-1.515L13.5 10h-3l-1.121 4.485A2 2 0 0 1 7.438 16H5.766a2 2 0 0 1-1.985-1.752Z");
}

.k3b_xjbia {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 8h8l-1.621 6.485A2 2 0 0 1 7.439 16H5.765a2 2 0 0 1-1.985-1.752zm18 0h-8l1.621 6.485A2 2 0 0 0 16.561 16h1.673a2 2 0 0 0 1.985-1.752zM11 8h2M4 9h16M4 10h16");
}
</style><g class="ft5dv1b6b"><path class="gf3pqxbud"/><path class="k3b_xjbia"/></g>`,
		"fallback": "coolicons:sunglasses-duotone",
	});
}

export default Component;
