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
		"content": `<style>.kh2yfrb0r {
  fill: currentColor;
  d: path("M6 3h12a4 4 0 0 1 0 8H6a4 4 0 0 1 0-8m1 5a1 1 0 1 0 0-2a1 1 0 0 0 0 2m8 7v5a1 1 0 0 1-1 1H6a4 4 0 0 1 0-8h8.121a1 1 0 0 1 .969 1.249A3 3 0 0 0 15 15m4 0v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0M8 17a1 1 0 1 0-2 0a1 1 0 0 0 2 0m10 3h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="kh2yfrb0r"/>`,
		"fallback": "coolicons:server-warning-corner-fill-round",
	});
}

export default Component;
