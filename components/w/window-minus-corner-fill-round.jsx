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
		"content": `<style>.ju_n8bb9t {
  fill: currentColor;
  d: path("M21.901 7H2.099A5.01 5.01 0 0 1 7 3h10a5.01 5.01 0 0 1 4.901 4M2 9h20v4a1 1 0 0 1-1 1h-6a2.94 2.94 0 0 0-1.709.531a2.998 2.998 0 0 0-.281 4.72A1 1 0 0 1 12.347 21H7a5 5 0 0 1-5-5Zm13 7h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="ju_n8bb9t"/>`,
		"fallback": "coolicons:window-minus-corner-fill-round",
	});
}

export default Component;
