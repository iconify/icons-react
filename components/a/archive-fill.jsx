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
		"content": `<style>.efq8erb1u {
  fill: currentColor;
  d: path("M5 3h14a3 3 0 0 1 0 6H5a3 3 0 0 1 0-6m15 8v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-7Zm-6 2h-4a1 1 0 0 0 0 2h4a1 1 0 0 0 0-2");
}
</style><path class="efq8erb1u"/>`,
		"fallback": "coolicons:archive-fill",
	});
}

export default Component;
