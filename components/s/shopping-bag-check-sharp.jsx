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
		"content": `<style>.ig4rbfb4i {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 7h14v14H5Zm3 0a4 4 0 1 1 8 0m-7 7l2 2l4-4");
}
</style><path class="ig4rbfb4i"/>`,
		"fallback": "coolicons:shopping-bag-check-sharp",
	});
}

export default Component;
