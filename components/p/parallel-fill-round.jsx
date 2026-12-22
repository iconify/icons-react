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
		"content": `<style>.qozjxabib {
  fill: currentColor;
  d: path("M2.293 8.293L6.586 4H5a1 1 0 0 1 0-2h4a1 1 0 0 1 1 1v4a1 1 0 0 1-2 0V5.414L3.707 9.707a.999.999 0 1 1-1.414-1.414M13 6h4a.997.997 0 0 1 1 1v4a1 1 0 0 1-2 0V9.414l-4.293 4.293a.999.999 0 1 1-1.414-1.414L14.586 8H13a1 1 0 0 1 0-2m1.293 14.293L18.586 16H17a1 1 0 0 1 0-2h4a.997.997 0 0 1 1 1v4a1 1 0 0 1-2 0v-1.586l-4.293 4.293a.999.999 0 1 1-1.414-1.414");
}
</style><path class="qozjxabib"/>`,
		"fallback": "coolicons:parallel-fill-round",
	});
}

export default Component;
