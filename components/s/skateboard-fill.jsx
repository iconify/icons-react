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
		"content": `<style>.qdfuy-m0l {
  fill: currentColor;
  d: path("m3.555 8.168l2.496 1.664a1 1 0 0 0 .555.168h10.788a1 1 0 0 0 .555-.168l2.496-1.664a1 1 0 0 1 1.11 1.664l-2.496 1.664a3 3 0 0 1-.91.41a3.001 3.001 0 1 1-4.385.094h-3.528a3 3 0 1 1-4.385-.094a3 3 0 0 1-.91-.41L2.445 9.832a1 1 0 0 1 1.11-1.664M7 14a1 1 0 1 0 2 0a1 1 0 0 0-2 0m8 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}
</style><path class="qdfuy-m0l"/>`,
		"fallback": "coolicons:skateboard-fill",
	});
}

export default Component;
