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
		"content": `<style>.kx646wx7l {
  fill: currentColor;
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414l-1.389-1.388A3 3 0 0 1 18 22H6a3 3 0 0 1-3-3v-9h5.586l-2-2H3V7c0-.696.239-1.367.681-1.904L1.293 2.707a.999.999 0 1 1 1.414-1.414M15 3a1 1 0 0 1 2 0v1h1a3 3 0 0 1 3 3v1h-8c-.206 0-.407.064-.575.182L8.243 4H15Zm6 7v6.757L14.243 10Z");
}
</style><path class="kx646wx7l"/>`,
		"fallback": "coolicons:calendar-off-fill",
	});
}

export default Component;
