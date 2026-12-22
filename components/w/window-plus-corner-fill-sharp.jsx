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
		"content": `<style>.nzyuhmo-g {
  fill: currentColor;
  d: path("M2 20V4a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v7.535a1 1 0 0 1-2 0V9H4v10h7.127a1 1 0 0 1 0 2H3a1 1 0 0 1-1-1m17-5v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}
</style><path class="nzyuhmo-g"/>`,
		"fallback": "coolicons:window-plus-corner-fill-sharp",
	});
}

export default Component;
