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
		"content": `<style>.viuq71i0w {
  fill: currentColor;
  d: path("M9 4h6V3a1 1 0 0 1 2 0v1h1a3 3 0 0 1 3 3v1H3V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 2 0Zm-6 6h18v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Zm8 10c.265 0 .52-.105.707-.293L15 16.414a2 2 0 0 0 0-2.828L14.414 13a2 2 0 0 0-2.828 0l-3.293 3.293A1 1 0 0 0 8 17v2a1 1 0 0 0 1 1Z");
}
</style><path class="viuq71i0w"/>`,
		"fallback": "coolicons:calendar-edit-fill",
	});
}

export default Component;
