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
		"content": `<style>.iwxvefqwg {
  fill: currentColor;
  d: path("M13 2c1.298 0 2.451.838 2.854 2.072A5.01 5.01 0 0 1 20 9v8a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 22H9a5 5 0 0 1-5-5V9a5.006 5.006 0 0 1 4.146-4.928A3.005 3.005 0 0 1 11 2Zm0 2h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2M8 17a1 1 0 0 0 1 1h2c.265 0 .52-.105.707-.293L15 14.414a2 2 0 0 0 0-2.828L14.414 11a2 2 0 0 0-2.828 0l-3.293 3.293A1 1 0 0 0 8 15Z");
}
</style><path class="iwxvefqwg"/>`,
		"fallback": "coolicons:clipboard-edit-fill-round",
	});
}

export default Component;
