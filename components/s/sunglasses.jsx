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
		"content": `<style>.ziaan_w_y {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 8h8l-1.621 6.485A2 2 0 0 1 7.439 16H5.765a2 2 0 0 1-1.985-1.752zm18 0h-8l1.621 6.485A2 2 0 0 0 16.561 16h1.673a2 2 0 0 0 1.985-1.752zM11 8h2M4 9h16M4 10h16");
}
</style><path class="ziaan_w_y"/>`,
		"fallback": "coolicons:sunglasses",
	});
}

export default Component;
