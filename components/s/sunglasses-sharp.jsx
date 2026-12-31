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
		"content": `<style>.pqnmv5bkc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 8h8l-2 8H4zm18 0h-8l2 8h5zM11 8h2M4 9h16M4 10h16");
}
</style><path class="pqnmv5bkc"/>`,
		"fallback": "coolicons:sunglasses-sharp",
	});
}

export default Component;
