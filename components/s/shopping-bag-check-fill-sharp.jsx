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
		"content": `<style>.tbofntb_b {
  fill: currentColor;
  d: path("M7.099 6a5.003 5.003 0 0 1 9.802 0H19a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1ZM9.17 6h5.66a3.002 3.002 0 0 0-5.66 0m.537 7.293a.999.999 0 1 0-1.414 1.414l2 2a1 1 0 0 0 1.414 0l4-4a.999.999 0 1 0-1.414-1.414L11 14.586Z");
}
</style><path class="tbofntb_b"/>`,
		"fallback": "coolicons:shopping-bag-check-fill-sharp",
	});
}

export default Component;
