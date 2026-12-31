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
		"content": `<style>.oqzb3-b1s {
  fill: currentColor;
  d: path("M7.035 6.401a5.001 5.001 0 0 1 9.93 0A4.99 4.99 0 0 1 20 11v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 22H9a5 5 0 0 1-5-5v-6a4.99 4.99 0 0 1 3.035-4.599M9.17 6h5.66a3.002 3.002 0 0 0-5.66 0M13 13v-2a1 1 0 0 0-2 0v2H9a1 1 0 0 0 0 2h2v2a1 1 0 0 0 2 0v-2h2a1 1 0 0 0 0-2Z");
}
</style><path class="oqzb3-b1s"/>`,
		"fallback": "coolicons:shopping-bag-plus-fill-round",
	});
}

export default Component;
