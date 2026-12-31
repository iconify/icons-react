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
		"content": `<style>.dp4f8tw0f {
  fill: currentColor;
  d: path("M15 14.99V21a1 1 0 0 1-1 1H9a5 5 0 0 1-5-5V9a5.006 5.006 0 0 1 4.146-4.928A3.005 3.005 0 0 1 11 2h2c1.298 0 2.451.838 2.854 2.072A5.01 5.01 0 0 1 20 9v2.121a1 1 0 0 1-1.249.969A3 3 0 0 0 18 12a2.993 2.993 0 0 0-3 2.99M10.999 6H13a.999.999 0 0 0 .865-1.5A1 1 0 0 0 13 4h-2a1 1 0 0 0-.001 2M19 15v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="dp4f8tw0f"/>`,
		"fallback": "coolicons:clipboard-warning-corner-fill-round",
	});
}

export default Component;
