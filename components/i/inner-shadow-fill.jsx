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
		"content": `<style>.knpoc-cod {
  fill: currentColor;
  d: path("M5 2h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3m14 4H9a3 3 0 0 0-3 3v10a1 1 0 0 0 2 0V9a1 1 0 0 1 1-1h10a1 1 0 0 0 0-2");
}
</style><path class="knpoc-cod"/>`,
		"fallback": "coolicons:inner-shadow-fill",
	});
}

export default Component;
