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

.qj0w7rsrd {
  d: path("M3 13h18a1 1 0 0 1 0 2h-4v2a1 1 0 0 1-2 0v-2h-2v2a1 1 0 0 1-2 0v-2H9v2a1 1 0 0 1-2 0v-2H3a1 1 0 0 1 0-2");
}

.y07a_gbhs {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 9a7 7 0 0 1 7-7c1.379 0 2.61.474 3.621 1.414c.828.771 1.424 1.746 2.005 2.706c.244.402.488.806.755 1.192c.228.328.474.647.762.924C16.672 8.742 17.264 9 18 9a3.994 3.994 0 0 1 4 4v8a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Z");
}
</style><g class="cuyn6tgcc"><path class="y07a_gbhs"/><path class="qj0w7rsrd"/></g>`,
		"fallback": "coolicons:piano-bulk-sharp",
	});
}

export default Component;
