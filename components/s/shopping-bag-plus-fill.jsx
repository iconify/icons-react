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
		"content": `<style>.x1q3-1-il {
  fill: currentColor;
  d: path("M7.099 6a5.003 5.003 0 0 1 9.802 0H17a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3ZM9.17 6h5.66a3.002 3.002 0 0 0-5.66 0M13 13v-2a1 1 0 0 0-2 0v2H9a1 1 0 0 0 0 2h2v2a1 1 0 0 0 2 0v-2h2a1 1 0 0 0 0-2Z");
}
</style><path class="x1q3-1-il"/>`,
		"fallback": "coolicons:shopping-bag-plus-fill",
	});
}

export default Component;
