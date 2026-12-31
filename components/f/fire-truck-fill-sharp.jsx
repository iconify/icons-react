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
		"content": `<style>.xzv8e111b {
  fill: currentColor;
  d: path("M13 3a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2Zm8 0a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2Zm-6 3a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v1h1c.379 0 .725.214.894.553l2 4c.07.139.106.292.106.447v6a1 1 0 0 1-1 1h-1.171a3 3 0 0 1-5.658 0H9.829a3 3 0 0 1-5.658 0H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1V9a1 1 0 0 1 0-2h8a1 1 0 0 1 0 2v2h2V8a1 1 0 0 1 1-1h1ZM6 9H5v2h1Zm3 0H8v2h1Zm10.882 3l-1.5-3H15v3ZM6.228 18.636a1 1 0 1 0 1.544-1.274a1 1 0 0 0-1.544 1.274m10 0a1 1 0 1 0 1.544-1.274a1 1 0 0 0-1.544 1.274");
}
</style><path class="xzv8e111b"/>`,
		"fallback": "coolicons:fire-truck-fill-sharp",
	});
}

export default Component;
