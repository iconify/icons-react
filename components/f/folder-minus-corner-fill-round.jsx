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
		"content": `<style>.va929kbdu {
  fill: currentColor;
  d: path("M22 13a1 1 0 0 1-1 1h-6a2.94 2.94 0 0 0-1.709.531a2.998 2.998 0 0 0-.281 4.72A1 1 0 0 1 12.347 21H7a5 5 0 0 1-5-5V6a3 3 0 0 1 3-3h5c.265 0 .52.105.707.293L12.414 5H17a5 5 0 0 1 5 5Zm-7 3h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="va929kbdu"/>`,
		"fallback": "coolicons:folder-minus-corner-fill-round",
	});
}

export default Component;
