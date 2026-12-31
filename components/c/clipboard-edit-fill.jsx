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
		"content": `<style>.ts6o1ccpw {
  fill: currentColor;
  d: path("M14 2a2 2 0 0 1 2 2h1a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1a2 2 0 0 1 2-2Zm0 4V4h-4v2ZM8 17a1 1 0 0 0 1 1h2c.265 0 .52-.105.707-.293L15 14.414a2 2 0 0 0 0-2.828L14.414 11a2 2 0 0 0-2.828 0l-3.293 3.293A1 1 0 0 0 8 15Z");
}
</style><path class="ts6o1ccpw"/>`,
		"fallback": "coolicons:clipboard-edit-fill",
	});
}

export default Component;
