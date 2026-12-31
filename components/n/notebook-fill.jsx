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
		"content": `<style>.h2kk7gbyp {
  fill: currentColor;
  d: path("M7 3v18H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm2 18V3h9a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3Zm3-14a1 1 0 0 0 0 2h4a1 1 0 0 0 0-2Zm4 4h-4a1 1 0 0 0 0 2h4a1 1 0 0 0 0-2");
}
</style><path class="h2kk7gbyp"/>`,
		"fallback": "coolicons:notebook-fill",
	});
}

export default Component;
