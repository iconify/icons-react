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
		"content": `<style>.tdhq-icif {
  fill: currentColor;
  d: path("M13 3a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2Zm8 0a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2Zm-6 3a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v1.009a3 3 0 0 1 2.447 1.649l1.236 2.472c.21.417.318.876.317 1.342V16c0 1.32-.866 2.487-2.128 2.872a3 3 0 0 1-5.701.128H9.829a3 3 0 0 1-5.701-.128A3.005 3.005 0 0 1 2 16v-3c0-.715.38-1.376 1-1.733V9a1 1 0 0 1 0-2h8a1 1 0 0 1 0 2v2h2V9a2 2 0 0 1 2-2ZM6 9H5v2h1Zm3 0H8v2h1Zm10.882 3l-1.224-2.447A1 1 0 0 0 17.764 9H15v3ZM6.228 18.636a1 1 0 1 0 1.544-1.274a1 1 0 0 0-1.544 1.274m10 0a1 1 0 1 0 1.544-1.274a1 1 0 0 0-1.544 1.274");
}
</style><path class="tdhq-icif"/>`,
		"fallback": "coolicons:fire-truck-fill-round",
	});
}

export default Component;
