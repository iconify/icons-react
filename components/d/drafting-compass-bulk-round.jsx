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

.q233ij1gu {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9.236 3.832a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338m6.317 8.274a7.9 7.9 0 0 0 2.063-1.488a7.9 7.9 0 0 0 1.489-2.064a1 1 0 1 1 1.788.894a9.9 9.9 0 0 1-1.862 2.585a9.9 9.9 0 0 1-2.585 1.862A9.8 9.8 0 0 1 12 14.944a9.8 9.8 0 0 1-4.447-1.05a9.9 9.9 0 0 1-2.585-1.862a9.9 9.9 0 0 1-1.862-2.585a.997.997 0 0 1 .447-1.341a.997.997 0 0 1 1.341.447a7.9 7.9 0 0 0 1.489 2.064a7.93 7.93 0 0 0 9.17 1.489");
}

.wl9o3ropl {
  d: path("m14.159 7.083l6.735 13.47a1 1 0 1 1-1.788.894L12.371 7.978a3.2 3.2 0 0 1-.742 0L4.894 21.447a1 1 0 1 1-1.788-.894l6.735-13.47a3 3 0 1 1 4.318 0");
}
</style><g class="cuyn6tgcc"><path class="q233ij1gu"/><path class="wl9o3ropl"/></g>`,
		"fallback": "coolicons:drafting-compass-bulk-round",
	});
}

export default Component;
