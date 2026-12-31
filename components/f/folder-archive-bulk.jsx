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

.fx-nqybnb {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 6a3 3 0 0 1 3-3h5c.265 0 .52.105.707.293L12.414 5H19a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-6a1 1 0 0 1-1-1v-3a4 4 0 0 0-8-.003V20a1 1 0 0 1-2 0Z");
}

.q3g81ubhk {
  d: path("M6.01 6a1 1 0 0 1 0 2H6a1 1 0 0 1 0-2Zm2 2a1 1 0 0 1 0 2H8a1 1 0 0 1 0-2Zm-2 2a1 1 0 0 1 0 2H6a1 1 0 0 1 0-2ZM11 17v2a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-2a3 3 0 1 1 6 0m-4 0v2h2v-2a1 1 0 0 0-2 0");
}
</style><g class="cuyn6tgcc"><path class="fx-nqybnb"/><path class="q3g81ubhk"/></g>`,
		"fallback": "coolicons:folder-archive-bulk",
	});
}

export default Component;
