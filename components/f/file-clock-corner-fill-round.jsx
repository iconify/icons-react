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
		"content": `<style>.fmdnb4rrb {
  fill: currentColor;
  d: path("M19.707 8.293A1 1 0 0 1 20 9v1.056a1 1 0 0 1-1.125.992a7.006 7.006 0 0 0-7.371 9.578A1 1 0 0 1 10.577 22H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM13 6a2 2 0 0 0 2 2h2l-4-4Zm0 12a5 5 0 1 1 10.001.001A5 5 0 0 1 13 18m2 0a3 3 0 1 0 6 0a3 3 0 0 0-6 0m4-1a1 1 0 0 1 0 2h-1a1 1 0 0 1-1-1v-1a1 1 0 0 1 2 0");
}
</style><path class="fmdnb4rrb"/>`,
		"fallback": "coolicons:file-clock-corner-fill-round",
	});
}

export default Component;
