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

.d7x10pbfy {
  d: path("M11 17v2a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-8.092c0-.866.373-1.689 1.024-2.258l6-5.25a3 3 0 0 1 3.952 0l6 5.25A3 3 0 0 1 21 10.908V19a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3v-2a1 1 0 0 0-2 0m4 2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-8.092a1 1 0 0 0-.341-.753l-6-5.25c-.378-.33-.94-.33-1.318 0l-6 5.25a1 1 0 0 0-.341.753V19a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a3 3 0 1 1 6 0Z");
}

.pkrx2u5ae {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 17a1 1 0 0 0-2 0v2a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-8.092c0-.866.373-1.689 1.024-2.258l6-5.25a3 3 0 0 1 3.952 0l6 5.25A3 3 0 0 1 21 10.908V19a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3Z");
}
</style><g class="cuyn6tgcc"><path class="pkrx2u5ae"/><path class="d7x10pbfy"/></g>`,
		"fallback": "coolicons:house-alt-1-bulk",
	});
}

export default Component;
