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
		"content": `<style>.zvi0-ccba {
  fill: currentColor;
  d: path("M14 2a2 2 0 0 1 2 2h1a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1a2 2 0 0 1 2-2Zm0 4V4h-4v2Zm-5 5a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2Zm3 0a1 1 0 0 0 0 2h3a1 1 0 0 0 0-2Zm-2.99 4H9a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2M15 15h-3a1 1 0 0 0 0 2h3a1 1 0 0 0 0-2");
}
</style><path class="zvi0-ccba"/>`,
		"fallback": "coolicons:clipboard-list-fill",
	});
}

export default Component;
