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

.endfjrcba {
  d: path("M13 7v1h7.523a1 1 0 0 1 0 2H13v8c0 .189.033.38.117.55c.08.164.202.303.34.42c.427.36 1.002.551 1.536.685C16.29 19.979 17.669 20 19 20a1 1 0 0 1 0 2c-2.399 0-6.463-.087-7.679-2.57A3.25 3.25 0 0 1 11 18v-8H3.477a1 1 0 0 1 0-2H11V3.202a1 1 0 0 1 2 0Z");
}

.goebb-yjs {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17.707 13.707L13.414 18a2 2 0 0 1-2.828 0L3 10.414a1.82 1.82 0 0 1-.524-1.466a1.82 1.82 0 0 1 .801-1.335l7.614-5.075a2 2 0 0 1 2.218 0l7.614 5.075c.453.303.747.793.801 1.335A1.82 1.82 0 0 1 21 10.414Z");
}
</style><g class="cuyn6tgcc"><path class="goebb-yjs"/><path class="endfjrcba"/></g>`,
		"fallback": "coolicons:kite-bulk",
	});
}

export default Component;
