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
		"content": `<style>.nthppo1sg {
  fill: currentColor;
  d: path("M5 2h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3m2 10a5 5 0 1 0 10.001-.001A5 5 0 0 0 7 12");
}
</style><path class="nthppo1sg"/>`,
		"fallback": "coolicons:gradient-radial-fill",
	});
}

export default Component;
