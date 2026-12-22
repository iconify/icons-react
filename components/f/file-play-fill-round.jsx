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
		"content": `<style>.h71-1gbsm {
  fill: currentColor;
  d: path("M19.707 8.293A1 1 0 0 1 20 9v8a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 22H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM13 7a2 2 0 0 0 2 2h3l-5-5Zm-1.008 4.264A2 2 0 0 0 9 13v4a2.002 2.002 0 0 0 2.992 1.736l3.5-2a2 2 0 0 0 0-3.472Z");
}
</style><path class="h71-1gbsm"/>`,
		"fallback": "coolicons:file-play-fill-round",
	});
}

export default Component;
