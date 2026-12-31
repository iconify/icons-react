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
		"content": `<style>.qcw_ihbrh {
  fill: currentColor;
  d: path("M2 7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v1.758l-1.879-1.879A3 3 0 0 0 15 9h-4a3 3 0 1 0 0 6h4a3 3 0 0 0 5.121 2.121L22 15.242V17a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22H7a5 5 0 0 1-5-5Zm15.293 7.293L18.586 13H11a1 1 0 0 1 0-2h7.586l-1.293-1.293a1 1 0 0 1 1.414-1.414l3 3a1 1 0 0 1 0 1.414l-3 3a1 1 0 0 1-1.414-1.414");
}
</style><path class="qcw_ihbrh"/>`,
		"fallback": "coolicons:exit-fill-round",
	});
}

export default Component;
