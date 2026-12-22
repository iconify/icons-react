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

.k54h0qbwu {
  d: path("M16 3a1 1 0 0 1 2 0v4.375a1 1 0 0 1-2 0ZM5 9h14.564a1 1 0 0 1 0 2H4.436a1 1 0 0 1 0-2Zm4 9a3 3 0 1 1 6 0v3a1 1 0 0 1-2 0v-3a1 1 0 0 0-2 0v3a1 1 0 0 1-2 0Z");
}

.o3cwdvb-i {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M16 22H8a5 5 0 0 1-5-5v-5.185a5 5 0 0 1 1.707-3.763l4-3.5a5 5 0 0 1 6.586 0l4 3.5A5 5 0 0 1 21 11.815V17a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 22");
}
</style><g class="cuyn6tgcc"><path class="o3cwdvb-i"/><path class="k54h0qbwu"/></g>`,
		"fallback": "coolicons:cabin-bulk-round",
	});
}

export default Component;
