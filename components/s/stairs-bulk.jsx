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
		"content": `<style>.c0g0kr1_j {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 13a1 1 0 0 1 1-1h3V9a1 1 0 0 1 1-1h3V5a1 1 0 0 1 1-1h4a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-2a1 1 0 0 1 1-1h3Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.ojgzpebhx {
  d: path("M6 16v-3a1 1 0 0 1 1-1h3V9a1 1 0 0 1 1-1h3V5a1 1 0 0 1 1-1h4a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-2a1 1 0 0 1 1-1Zm-2 2v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-3v2a2 2 0 0 1-2 2h-2v2a2 2 0 0 1-2 2H8v2a2 2 0 0 1-2 2Z");
}
</style><g class="cuyn6tgcc"><path class="c0g0kr1_j"/><path class="ojgzpebhx"/></g>`,
		"fallback": "coolicons:stairs-bulk",
	});
}

export default Component;
