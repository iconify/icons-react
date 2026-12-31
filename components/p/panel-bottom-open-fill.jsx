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
		"content": `<style>.me64mlb8q {
  fill: currentColor;
  d: path("M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Zm16 8V6a1 1 0 0 0-1-1H6a.997.997 0 0 0-1 1v8Zm-4.707-2.293L12 9.414l-2.293 2.293a.999.999 0 1 1-1.414-1.414l3-3a.997.997 0 0 1 1.414 0l3 3a.999.999 0 1 1-1.414 1.414");
}
</style><path class="me64mlb8q"/>`,
		"fallback": "coolicons:panel-bottom-open-fill",
	});
}

export default Component;
