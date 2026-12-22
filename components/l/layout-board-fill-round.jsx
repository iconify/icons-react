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
		"content": `<style>.hq0h_5bod {
  fill: currentColor;
  d: path("M11 8H3a5 5 0 0 1 5-5h3Zm10 6h-8V3h3a5 5 0 0 1 5 5Zm-10-4v11H8a5 5 0 0 1-5-5v-6Zm2 11v-5h8a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 21Z");
}
</style><path class="hq0h_5bod"/>`,
		"fallback": "coolicons:layout-board-fill-round",
	});
}

export default Component;
