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
		"content": `<style>.al8x3tb7t {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 8h8l-1.394 5.575A3.2 3.2 0 0 1 6.5 16a2.83 2.83 0 0 1-2.81-2.48zm18 0h-8l1.394 5.575A3.2 3.2 0 0 0 17.5 16a2.83 2.83 0 0 0 2.81-2.48zM11 8h2M4 9h16M4 10h16");
}
</style><path class="al8x3tb7t"/>`,
		"fallback": "coolicons:sunglasses-round",
	});
}

export default Component;
