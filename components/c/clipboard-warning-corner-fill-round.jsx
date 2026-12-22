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
		"content": `<style>.so69wqbio {
  fill: currentColor;
  d: path("M13 2c1.299 0 2.451.837 2.854 2.072A5.01 5.01 0 0 1 20 9v2a1 1 0 0 1-2 0V9a3.006 3.006 0 0 0-2.21-2.895A3 3 0 0 1 13 8h-2a3 3 0 0 1-2.79-1.895A3.006 3.006 0 0 0 6 9v8a3 3 0 0 0 3 3h5a1 1 0 0 1 0 2H9a5 5 0 0 1-5-5V9a5.006 5.006 0 0 1 4.146-4.928A3 3 0 0 1 11 2Zm6 13v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="so69wqbio"/>`,
		"fallback": "coolicons:clipboard-warning-corner-fill-round",
	});
}

export default Component;
