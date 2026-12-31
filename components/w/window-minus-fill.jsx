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
		"content": `<style>.yqg-uhcgo {
  fill: currentColor;
  d: path("M22 7H2V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3Zm0 2v9a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V9Zm-7 5H9a1 1 0 0 0 0 2h6a1 1 0 0 0 0-2");
}
</style><path class="yqg-uhcgo"/>`,
		"fallback": "coolicons:window-minus-fill",
	});
}

export default Component;
