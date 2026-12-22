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

.v1uqm9b2d {
  d: path("M16 3a1 1 0 0 1 2 0v4.375a1 1 0 0 1-2 0ZM5 9h14.782a1 1 0 0 1 0 2H4.218a1 1 0 0 1 0-2Zm4 8a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4a1 1 0 0 1-2 0v-4h-2v4a1 1 0 0 1-2 0Z");
}
</style><g class="cuyn6tgcc"><path class="k0z9u4bez"/><path class="v1uqm9b2d"/></g>`,
		"fallback": "coolicons:cabin-bulk",
	});
}

export default Component;
