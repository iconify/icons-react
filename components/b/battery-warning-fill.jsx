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
		"content": `<style>.r2fyjcrmh {
  fill: currentColor;
  d: path("M5 6h11a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3m5 2v5a1 1 0 0 0 2 0V8a1 1 0 0 0-2 0m12 6a1 1 0 0 1-2 0v-4a1 1 0 0 1 2 0Zm-11 3h.01a1 1 0 0 0 0-2H11a1 1 0 0 0 0 2");
}
</style><path class="r2fyjcrmh"/>`,
		"fallback": "coolicons:battery-warning-fill",
	});
}

export default Component;
