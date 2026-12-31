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
		"content": `<style>.e03rc2ieb {
  fill: currentColor;
  d: path("M11 18H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v6.337a1.002 1.002 0 0 1-1.333.943a4.9 4.9 0 0 0-1.936-.279a5 5 0 0 0-1.894.485a5 5 0 0 0-1.566 1.173a5 5 0 0 0-.995 1.685a1 1 0 0 1-.278.415A3 3 0 0 0 12 17a1 1 0 0 1-1 1m11-1v4a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1a3 3 0 1 1 6 0a1 1 0 0 1 1 1m-3-1a1 1 0 0 0-2 0Zm-3 2v2h4v-2Zm-7 3H6a1 1 0 0 1 0-2h3a1 1 0 0 1 0 2");
}
</style><path class="e03rc2ieb"/>`,
		"fallback": "coolicons:monitor-lock-corner-fill-sharp",
	});
}

export default Component;
