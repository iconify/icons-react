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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.n3ea6gw5u {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 9a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 20H7a5 5 0 0 1-5-5Z");
}

.y57g-yovh {
  d: path("M7 15a1 1 0 0 1-2 0V9a1 1 0 0 1 2 0v2h2V9a1 1 0 0 1 2 0v6a1 1 0 0 1-2 0v-2H7Zm6 0V9a1 1 0 0 1 1-1h1a4 4 0 0 1 0 8h-1a1 1 0 0 1-1-1m2-1a2 2 0 1 0 0-4Z");
}
</style><g class="cuyn6tgcc"><path class="n3ea6gw5u"/><path class="y57g-yovh"/></g>`,
		"fallback": "coolicons:badge-hd-bulk-round",
	});
}

export default Component;
