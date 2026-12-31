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
		"content": `<style>.hjx-u9w-t {
  fill: currentColor;
  d: path("M5 3h14a3 3 0 0 1 0 6H5a3 3 0 0 1 0-6m15 8v5a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 21H9a5 5 0 0 1-5-5v-5Zm-6 2h-4a1 1 0 0 0 0 2h4a1 1 0 0 0 0-2");
}
</style><path class="hjx-u9w-t"/>`,
		"fallback": "coolicons:archive-fill-round",
	});
}

export default Component;
