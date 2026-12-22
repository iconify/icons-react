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

.k0z9u4bez {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M18 22H6a3 3 0 0 1-3-3v-8.092c0-.866.373-1.689 1.024-2.258l6-5.25a3 3 0 0 1 3.952 0l6 5.25A3 3 0 0 1 21 10.908V19a3 3 0 0 1-3 3");
}

.kz6djhgaw {
  d: path("M6 22a3 3 0 0 1-3-3v-8.092c0-.866.373-1.689 1.024-2.258l6-5.25a3 3 0 0 1 3.952 0l6 5.25A3 3 0 0 1 21 10.908V19a3 3 0 0 1-3 3Zm12-2a1 1 0 0 0 1-1v-8.092a1 1 0 0 0-.341-.753l-6-5.25c-.378-.33-.94-.33-1.318 0l-6 5.25a1 1 0 0 0-.341.753V19a1 1 0 0 0 1 1Z");
}
</style><g class="cuyn6tgcc"><path class="k0z9u4bez"/><path class="kz6djhgaw"/></g>`,
		"fallback": "coolicons:house-bulk",
	});
}

export default Component;
