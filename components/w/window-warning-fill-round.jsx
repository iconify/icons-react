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
		"content": `<style>.lcuj2zb1c {
  fill: currentColor;
  d: path("M21.901 7H2.099A5.01 5.01 0 0 1 7 3h10a5.01 5.01 0 0 1 4.901 4M22 9v7a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 21H7a5 5 0 0 1-5-5V9Zm-9 3a1 1 0 0 0-2 0v3a1 1 0 0 0 2 0Zm-.99 5H12a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2");
}
</style><path class="lcuj2zb1c"/>`,
		"fallback": "coolicons:window-warning-fill-round",
	});
}

export default Component;
