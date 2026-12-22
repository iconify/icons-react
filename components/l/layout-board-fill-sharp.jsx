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
		"content": `<style>.ctz2tq-6e {
  fill: currentColor;
  d: path("M11 8H3V4a1 1 0 0 1 1-1h7Zm10 6h-8V3h7a1 1 0 0 1 1 1Zm-10-4v11H4a1 1 0 0 1-1-1V10Zm2 11v-5h8v4a1 1 0 0 1-1 1Z");
}
</style><path class="ctz2tq-6e"/>`,
		"fallback": "coolicons:layout-board-fill-sharp",
	});
}

export default Component;
