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
		"content": `<style>.p4b6mgbfm {
  fill: currentColor;
  d: path("M21 21H9v-5a1 1 0 0 0-2 0v5H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v15h4v-2.171A3 3 0 0 1 16 14v-3a3 3 0 1 1 6 0v3c0 1.27-.803 2.405-2 2.829V19h1a1 1 0 0 1 0 2M9 7H7a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2m0 4H7a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2");
}
</style><path class="p4b6mgbfm"/>`,
		"fallback": "coolicons:building-tree-fill-sharp",
	});
}

export default Component;
