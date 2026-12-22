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

.kwjqq_bzz {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17 22v-7a3 3 0 0 0-3-3h-4a3 3 0 0 0-3 3v7H6a3 3 0 0 1-3-3v-8.092c0-.866.373-1.689 1.024-2.258l6-5.25a3 3 0 0 1 3.952 0l6 5.25A3 3 0 0 1 21 10.908V19a3 3 0 0 1-3 3Z");
}

.ocs08mnds {
  d: path("M10 14a.997.997 0 0 0-1 1v4a3 3 0 1 1-6 0v-8.092c0-.866.373-1.689 1.024-2.258l6-5.25a3 3 0 0 1 3.952 0l6 5.25A3 3 0 0 1 21 10.908V19a3 3 0 1 1-6 0v-4a.997.997 0 0 0-1-1Zm4-2a3 3 0 0 1 3 3v4a1 1 0 0 0 2 0v-8.092a1 1 0 0 0-.341-.753l-6-5.25c-.378-.33-.94-.33-1.318 0l-6 5.25a1 1 0 0 0-.341.753V19a1 1 0 0 0 2 0v-4a3 3 0 0 1 3-3Z");
}
</style><g class="cuyn6tgcc"><path class="kwjqq_bzz"/><path class="ocs08mnds"/></g>`,
		"fallback": "coolicons:house-garage-open-bulk",
	});
}

export default Component;
