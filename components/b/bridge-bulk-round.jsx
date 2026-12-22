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
		"content": `<style>.c86ao7bzu {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 5h10a5 5 0 0 1 5 5v6a3 3 0 0 1-3 3h-1a3 3 0 0 1-3-3v-2a3 3 0 1 0-6 0v2a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-6a5 5 0 0 1 5-5");
}

.cuyn6tgcc {
  fill: currentColor;
}

.dvz4debgf {
  d: path("M17 5a5 5 0 0 1 5 5v6a3 3 0 0 1-3 3h-1a3 3 0 0 1-3-3v-2a3 3 0 1 0-6 0v2a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-6a5 5 0 0 1 5-5ZM7 7a3 3 0 0 0-3 3v6a1 1 0 0 0 1 1h1a.997.997 0 0 0 1-1v-2a5 5 0 0 1 10 0v2a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-6a3 3 0 0 0-3-3Z");
}
</style><g class="cuyn6tgcc"><path class="c86ao7bzu"/><path class="dvz4debgf"/></g>`,
		"fallback": "coolicons:bridge-bulk-round",
	});
}

export default Component;
