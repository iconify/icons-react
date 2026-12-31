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
		"content": `<style>.sq0r8lb2v {
  fill: currentColor;
  d: path("M9 4h6V3a1 1 0 0 1 2 0v1h1a3 3 0 0 1 3 3v1H3V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 2 0Zm-6 6h18v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Zm11.707 7.293L13.414 16l1.293-1.293a.999.999 0 1 0-1.414-1.414L12 14.586l-1.293-1.293a.999.999 0 1 0-1.414 1.414L10.586 16l-1.293 1.293a.999.999 0 1 0 1.414 1.414L12 17.414l1.293 1.293a.999.999 0 1 0 1.414-1.414");
}
</style><path class="sq0r8lb2v"/>`,
		"fallback": "coolicons:calendar-close-fill",
	});
}

export default Component;
