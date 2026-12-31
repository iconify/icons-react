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
		"content": `<style>.nu5lemizd {
  fill: currentColor;
  d: path("M4 2h5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2m11 5a2 2 0 0 1 2 2v1a1 1 0 0 1-2 0V9h-1a1 1 0 0 1 0-2ZM9 17a2 2 0 0 1-2-2v-1a1 1 0 0 1 2 0v1h1a1 1 0 0 1 0 2Zm6-4h5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2");
}
</style><path class="nu5lemizd"/>`,
		"fallback": "coolicons:send-to-back-fill",
	});
}

export default Component;
