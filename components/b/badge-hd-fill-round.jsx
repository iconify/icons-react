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
		"content": `<style>.cc1pipb5g {
  fill: currentColor;
  d: path("M2 9a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 20H7a5 5 0 0 1-5-5Zm5 6v-2h2v2a1 1 0 0 0 2 0V9a1 1 0 0 0-2 0v2H7V9a1 1 0 0 0-2 0v6a1 1 0 0 0 2 0m6 0a1 1 0 0 0 1 1h1a4 4 0 0 0 0-8h-1a1 1 0 0 0-1 1Zm2-1v-4a2 2 0 1 1 0 4");
}
</style><path class="cc1pipb5g"/>`,
		"fallback": "coolicons:badge-hd-fill-round",
	});
}

export default Component;
