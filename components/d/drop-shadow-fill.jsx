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
		"content": `<style>.w9ucyqb_i {
  fill: currentColor;
  d: path("M2 5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Zm20 3v11a3 3 0 0 1-3 3H8a2 2 0 0 1-2-2a.997.997 0 0 1 1-1h8a4 4 0 0 0 4-4V7a1 1 0 0 1 1-1a2 2 0 0 1 2 2");
}
</style><path class="w9ucyqb_i"/>`,
		"fallback": "coolicons:drop-shadow-fill",
	});
}

export default Component;
