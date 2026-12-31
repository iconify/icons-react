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
		"content": `<style>.sv06wj3ck {
  fill: currentColor;
  d: path("M20 13a1 1 0 0 1-1 1h-4a3 3 0 0 0-2.493 1.323a3.004 3.004 0 0 0 .993 4.282a1 1 0 0 1 .5.866V21a1 1 0 0 1-1 1H9a5 5 0 0 1-5-5V9a5.006 5.006 0 0 1 4.146-4.928A3.005 3.005 0 0 1 11 2h2c1.298 0 2.451.838 2.854 2.072A5.01 5.01 0 0 1 20 9Zm-9.001-7H13a.999.999 0 0 0 .865-1.5A1 1 0 0 0 13 4h-2a1 1 0 0 0-.001 2M15 16h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="sv06wj3ck"/>`,
		"fallback": "coolicons:clipboard-minus-corner-fill-round",
	});
}

export default Component;
