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
		"content": `<style>.wblhkqbvo {
  fill: currentColor;
  d: path("M11 8H3V4a1 1 0 0 1 1-1h7Zm2 0V3h7a1 1 0 0 1 1 1v4Zm2 6H3v-4h18v1a1 1 0 0 1-1 1h-1.8l-.05-.001a3.01 3.01 0 0 0-2.989 2.014C15.108 14 15.054 14 15 14m4 7a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0v2h2a1 1 0 0 1 0 2h-2ZM3 16h8.222q.001.02.02.024a.95.95 0 0 1 .734.734q.005.019.024.02V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z");
}
</style><path class="wblhkqbvo"/>`,
		"fallback": "coolicons:table-plus-corner-fill-sharp",
	});
}

export default Component;
