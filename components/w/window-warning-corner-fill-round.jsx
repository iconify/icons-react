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
		"content": `<style>.opwteer_s {
  fill: currentColor;
  d: path("M21.901 7H2.099A5.01 5.01 0 0 1 7 3h10a5.01 5.01 0 0 1 4.901 4M2 9h20v3.347a1 1 0 0 1-1.749.662a3 3 0 0 0-3.875-.531A2.99 2.99 0 0 0 15 14.99V20a1 1 0 0 1-1 1H7a5 5 0 0 1-5-5Zm17 6v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="opwteer_s"/>`,
		"fallback": "coolicons:window-warning-corner-fill-round",
	});
}

export default Component;
