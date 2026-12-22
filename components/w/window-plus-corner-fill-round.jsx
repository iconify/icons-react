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
		"content": `<style>.d6xyh9j4s {
  fill: currentColor;
  d: path("M2 16V8a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v3.535a1 1 0 0 1-2 0V9H4v7a3 3 0 0 0 3 3h4.127a1 1 0 0 1 0 2H7a5 5 0 0 1-5-5m17 5a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0v2h2a1 1 0 0 1 0 2h-2Z");
}
</style><path class="d6xyh9j4s"/>`,
		"fallback": "coolicons:window-plus-corner-fill-round",
	});
}

export default Component;
