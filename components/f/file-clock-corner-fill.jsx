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
		"content": `<style>.ylavdnsov {
  fill: currentColor;
  d: path("M19.707 8.293A1 1 0 0 1 20 9v1.056a1 1 0 0 1-1.125.992a7.006 7.006 0 0 0-7.371 9.578A1 1 0 0 1 10.577 22H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h6c.265 0 .52.105.707.293ZM17 8l-4-4v2a2 2 0 0 0 2 2Zm-4 10a5 5 0 1 1 10.001.001A5 5 0 0 1 13 18m2 0a3 3 0 1 0 6 0a3 3 0 0 0-6 0m4-1a1 1 0 0 1 0 2h-1a1 1 0 0 1-1-1v-1a1 1 0 0 1 2 0");
}
</style><path class="ylavdnsov"/>`,
		"fallback": "coolicons:file-clock-corner-fill",
	});
}

export default Component;
