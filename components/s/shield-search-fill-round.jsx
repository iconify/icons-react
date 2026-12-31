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
		"content": `<style>.vjbg6hbdq {
  fill: currentColor;
  d: path("M21 7v3c-.001 5.712-3.495 9.647-8.594 11.914a1 1 0 0 1-.812 0C6.495 19.647 3.001 15.712 3 10V7a2 2 0 0 1 2-2c2.405-.001 4.569-1.235 6.349-2.759a1 1 0 0 1 1.302 0C14.431 3.765 16.595 4.999 19 5a2 2 0 0 1 2 2m-7.835 7.579l1.128 1.128a.999.999 0 1 0 1.414-1.414l-1.128-1.128a3.5 3.5 0 1 0-1.414 1.414");
}
</style><path class="vjbg6hbdq"/>`,
		"fallback": "coolicons:shield-search-fill-round",
	});
}

export default Component;
