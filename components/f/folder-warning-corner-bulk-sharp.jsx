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

.kdxb9hbmy {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 3h7c.265 0 .52.105.707.293L12.414 5H21a1 1 0 0 1 1 1v6.347a1 1 0 0 1-1.749.662A3.002 3.002 0 0 0 15 15v5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1");
}

.nw-kzcccn {
  d: path("M19 18a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0Zm-.99 2a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="kdxb9hbmy"/><path class="nw-kzcccn"/></g>`,
		"fallback": "coolicons:folder-warning-corner-bulk-sharp",
	});
}

export default Component;
