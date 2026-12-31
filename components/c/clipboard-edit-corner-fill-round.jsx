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
		"content": `<style>.m9n8qoqmz {
  fill: currentColor;
  d: path("M11 18v3a1 1 0 0 1-1 1H9a5 5 0 0 1-5-5V9a5.006 5.006 0 0 1 4.146-4.928A3.005 3.005 0 0 1 11 2h2c1.298 0 2.451.838 2.854 2.072A5.01 5.01 0 0 1 20 9v1.121a1 1 0 0 1-1.249.969a2.96 2.96 0 0 0-1.542.011a2.97 2.97 0 0 0-1.334.774l-4 4A3 3 0 0 0 11 18m-.001-12H13a.999.999 0 0 0 .865-1.5A1 1 0 0 0 13 4h-2a1 1 0 0 0-.001 2M13 21v-3c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><path class="m9n8qoqmz"/>`,
		"fallback": "coolicons:clipboard-edit-corner-fill-round",
	});
}

export default Component;
