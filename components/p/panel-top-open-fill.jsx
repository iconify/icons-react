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
		"content": `<style>.wysr5izje {
  fill: currentColor;
  d: path("M21 18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3ZM5 18a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8H5Zm4.707-5.707L12 14.586l2.293-2.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0l-3-3a.999.999 0 1 1 1.414-1.414");
}
</style><path class="wysr5izje"/>`,
		"fallback": "coolicons:panel-top-open-fill",
	});
}

export default Component;
