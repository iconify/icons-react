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
		"content": `<style>.t9squ9r0u {
  fill: currentColor;
  d: path("M10 4v6a3.27 3.27 0 0 0 1.569 2.794c.455.277.978.436 1.508.477a1 1 0 0 1 .923.997V19a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h4.095q.1 0 .2.02a1 1 0 0 1 .78 1.18A4 4 0 0 0 10 4m4.707 6.707a2 2 0 0 1-.635.424c-.69.286-1.561.163-1.932-.549A1.25 1.25 0 0 1 12 10V4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3.586Z");
}
</style><path class="t9squ9r0u"/>`,
		"fallback": "coolicons:mobile-chat-corner-top-right-fill",
	});
}

export default Component;
