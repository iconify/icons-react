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
		"content": `<style>.w3nynqjan {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 9a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Zm3-2a4 4 0 1 1 8 0m-4 6c-1-2-4-2-4 0s4 4 4 4s4-2 4-4s-3-2-4 0");
}
</style><path class="w3nynqjan"/>`,
		"fallback": "coolicons:shopping-bag-heart",
	});
}

export default Component;
