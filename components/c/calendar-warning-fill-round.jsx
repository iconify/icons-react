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
		"content": `<style>.f4i0_yb6e {
  fill: currentColor;
  d: path("M9 4h6V3a1 1 0 0 1 2 0v1.099A5.02 5.02 0 0 1 20.901 8H3.099A5.02 5.02 0 0 1 7 4.099V3a1 1 0 0 1 2 0Zm-6 6h18v7a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 22H8a5 5 0 0 1-5-5Zm10 6v-3a1 1 0 0 0-2 0v3a1 1 0 0 0 2 0m-.99 4a1 1 0 0 0 0-2H12a1 1 0 0 0 0 2Z");
}
</style><path class="f4i0_yb6e"/>`,
		"fallback": "coolicons:calendar-warning-fill-round",
	});
}

export default Component;
