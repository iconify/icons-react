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
		"content": `<style>.hb5kkrb9z {
  fill: currentColor;
  d: path("M9 4h6V3a1 1 0 0 1 2 0v1.099A5.02 5.02 0 0 1 20.901 8H3.099A5.02 5.02 0 0 1 7 4.099V3a1 1 0 0 1 2 0Zm-6 6h18v7a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 22H8a5 5 0 0 1-5-5Zm11.707 7.293L13.414 16l1.293-1.293a.999.999 0 1 0-1.414-1.414L12 14.586l-1.293-1.293a.999.999 0 1 0-1.414 1.414L10.586 16l-1.293 1.293a.999.999 0 1 0 1.414 1.414L12 17.414l1.293 1.293a.999.999 0 1 0 1.414-1.414");
}
</style><path class="hb5kkrb9z"/>`,
		"fallback": "coolicons:calendar-close-fill-round",
	});
}

export default Component;
