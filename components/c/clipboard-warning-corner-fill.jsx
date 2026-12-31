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
		"content": `<style>.f-9vv-c4v {
  fill: currentColor;
  d: path("M15 14.99V21a1 1 0 0 1-1 1H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2h1a3 3 0 0 1 3 3v4.121a1 1 0 0 1-1.249.969A3 3 0 0 0 18 12a2.993 2.993 0 0 0-3 2.99M14 4h-4v2h4Zm5 11v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="f-9vv-c4v"/>`,
		"fallback": "coolicons:clipboard-warning-corner-fill",
	});
}

export default Component;
