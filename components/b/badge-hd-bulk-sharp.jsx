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
		"content": `<style>.bc11tac6h {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 5a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.y57g-yovh {
  d: path("M7 15a1 1 0 0 1-2 0V9a1 1 0 0 1 2 0v2h2V9a1 1 0 0 1 2 0v6a1 1 0 0 1-2 0v-2H7Zm6 0V9a1 1 0 0 1 1-1h1a4 4 0 0 1 0 8h-1a1 1 0 0 1-1-1m2-1a2 2 0 1 0 0-4Z");
}
</style><g class="cuyn6tgcc"><path class="bc11tac6h"/><path class="y57g-yovh"/></g>`,
		"fallback": "coolicons:badge-hd-bulk-sharp",
	});
}

export default Component;
