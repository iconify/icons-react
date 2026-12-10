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
		"content": `<style>.wlq2f8r0j {
  fill: currentColor;
  d: path("M18 2a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3h1a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v1H7V5a3 3 0 0 1 3-3zm-7 5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zm-8 9a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-5H3zm1-8a1 1 0 0 0-1 1v1h9V9a1 1 0 0 0-1-1z");
}
</style><path class="wlq2f8r0j"/>`,
		"fallback": "fluent:window-rectangle-portrait-24-light",
	});
}

export default Component;
