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
		"content": `<style>.o55iwzb-s {
  fill: currentColor;
  d: path("M9 4h6V3a1 1 0 0 1 2 0v1.099A5.02 5.02 0 0 1 20.901 8H3.099A5.02 5.02 0 0 1 7 4.099V3a1 1 0 0 1 2 0Zm-6 6h18v7a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 22H8a5 5 0 0 1-5-5Zm8 10c.265 0 .52-.105.707-.293L15 16.414a2 2 0 0 0 0-2.828L14.414 13a2 2 0 0 0-2.828 0l-3.293 3.293A1 1 0 0 0 8 17v2a1 1 0 0 0 1 1Z");
}
</style><path class="o55iwzb-s"/>`,
		"fallback": "coolicons:calendar-edit-fill-round",
	});
}

export default Component;
