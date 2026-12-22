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

.o8nvccb4q {
  d: path("m11.58 9.113l1 1.5a2.5 2.5 0 0 1 0 2.774l-1 1.5A2.5 2.5 0 0 1 7 13.5v-3a2.5 2.5 0 0 1 4.58-1.387M17 15a1 1 0 0 1-2 0V9a1 1 0 0 1 2 0Zm-7.084-4.777A.499.499 0 0 0 9 10.5v3c0 .499.639.692.916.277l1-1.5a.5.5 0 0 0 0-.554Z");
}

.riis51qtn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12");
}
</style><g class="cuyn6tgcc"><path class="riis51qtn"/><path class="o8nvccb4q"/></g>`,
		"fallback": "coolicons:circle-skip-forward-bulk-round",
	});
}

export default Component;
