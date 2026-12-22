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
		"content": `<style>.k3i6wm9mw {
  fill: currentColor;
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m18 11v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2c0-.715.38-1.376 1-1.733V16a3 3 0 1 1 6 0v.267A2 2 0 0 1 22 18m-10 0v2c-.002.268.023.538.075.8a1 1 0 0 1-.98 1.2H3a1 1 0 0 1-1-1a6.9 6.9 0 0 1 .874-3.386a6.9 6.9 0 0 1 2.402-2.541a6.9 6.9 0 0 1 3.335-1.061a6.9 6.9 0 0 1 3.433.683a1 1 0 0 1 .443 1.381A3.96 3.96 0 0 0 12 18m5-2h2a1 1 0 0 0-2 0m-1 4h4v-2h-4Z");
}
</style><path class="k3i6wm9mw"/>`,
		"fallback": "coolicons:user-lock-corner-fill",
	});
}

export default Component;
