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

.y0qxrcbfb {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 8h8l-1.394 5.575A3.2 3.2 0 0 1 6.5 16a2.83 2.83 0 0 1-2.81-2.48zm18 0h-8l1.394 5.575A3.2 3.2 0 0 0 17.5 16a2.83 2.83 0 0 0 2.81-2.48zM11 8h2M4 9h16M4 10h16");
}

.ymf307lyv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 8h18l-.69 5.519A2.83 2.83 0 0 1 17.5 16c-1.469 0-2.75-1-3.106-2.425L13.5 10h-3l-.894 3.575A3.2 3.2 0 0 1 6.5 16a2.83 2.83 0 0 1-2.81-2.481Z");
}
</style><g class="ft5dv1b6b"><path class="ymf307lyv"/><path class="y0qxrcbfb"/></g>`,
		"fallback": "coolicons:sunglasses-duotone-round",
	});
}

export default Component;
