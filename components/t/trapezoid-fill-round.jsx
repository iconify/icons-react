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
		"content": `<style>.d_be1hn4t {
  fill: currentColor;
  d: path("M19.651 5.676A3 3 0 0 1 22 8.604v6.792a3 3 0 0 1-2.349 2.928L5.169 21.542A2.604 2.604 0 0 1 2 19V5a2.604 2.604 0 0 1 3.169-2.542Z");
}
</style><path class="d_be1hn4t"/>`,
		"fallback": "coolicons:trapezoid-fill-round",
	});
}

export default Component;
