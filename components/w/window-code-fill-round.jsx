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
		"content": `<style>.kvur_11sp {
  fill: currentColor;
  d: path("M21.901 7H2.099A5.01 5.01 0 0 1 7 3h10a5.01 5.01 0 0 1 4.901 4M22 9v7a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 21H7a5 5 0 0 1-5-5V9Zm-11.293 4.707a.999.999 0 1 0-1.414-1.414l-2 2a.997.997 0 0 0 0 1.414l2 2a.999.999 0 1 0 1.414-1.414L9.414 15Zm6 .586l-2-2a.999.999 0 1 0-1.414 1.414L14.586 15l-1.293 1.293a.999.999 0 1 0 1.414 1.414l2-2a1 1 0 0 0 0-1.414");
}
</style><path class="kvur_11sp"/>`,
		"fallback": "coolicons:window-code-fill-round",
	});
}

export default Component;
