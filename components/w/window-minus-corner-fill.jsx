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
		"content": `<style>.w1zzcsbfp {
  fill: currentColor;
  d: path("M2 18V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v7a1 1 0 0 1-2 0V9H4v9a1 1 0 0 0 1 1h6.535a1 1 0 0 1 0 2H5a3 3 0 0 1-3-3m13-2h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="w1zzcsbfp"/>`,
		"fallback": "coolicons:window-minus-corner-fill",
	});
}

export default Component;
