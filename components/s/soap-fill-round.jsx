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
		"content": `<style>.glxg3qbeo {
  fill: currentColor;
  d: path("M13.2 5a3 3 0 1 1 6 0a3 3 0 0 1-6 0m7.79-1a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2ZM15.2 5a1.001 1.001 0 1 0 2.002-.002A1.001 1.001 0 0 0 15.2 5m1.083 9.237a4 4 0 0 1-1.789 5.366l-3.22 1.61a3.995 3.995 0 0 1-5.366-1.789l-3.131-6.261a4 4 0 0 1 1.789-5.366l3.22-1.61a3.995 3.995 0 0 1 5.366 1.789ZM16.3 11.2a2.85 2.85 0 1 1 5.7 0a2.85 2.85 0 0 1-5.7 0M7.527 9.67l-.009.005h-.001l-.001.001l-.007.004a2.79 2.79 0 0 0-1.248 3.743l1.529 3.059a2.79 2.79 0 0 0 3.743 1.248l.009-.005h.001l.008-.005a2.79 2.79 0 0 0 1.248-3.743l-1.529-3.059A2.79 2.79 0 0 0 7.527 9.67M18.3 11.2a.851.851 0 1 0 1.702 0a.851.851 0 0 0-1.702 0m-7.652 4.736l-.008.004a.787.787 0 0 1-1.06-.353l-1.53-3.059a.79.79 0 0 1 .353-1.06l.009-.004h.001l.007-.004a.79.79 0 0 1 1.061.353l1.529 3.059a.79.79 0 0 1-.353 1.06Z");
}
</style><path class="glxg3qbeo"/>`,
		"fallback": "coolicons:soap-fill-round",
	});
}

export default Component;
