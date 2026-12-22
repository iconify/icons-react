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

.kpocw1b3q {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 3h7c.265 0 .52.105.707.293L12.414 5H21a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-4a3 3 0 0 0-2.656 4.407a1 1 0 0 1-.176 1.175l-1.293 1.293a2.96 2.96 0 0 0-.785 1.375a1 1 0 0 1-.968.75H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1");
}

.p2xxc7bno {
  d: path("M22 15v4a1 1 0 0 1-2 0v-1.586l-4.293 4.293a.999.999 0 1 1-1.414-1.414L18.586 16H17a1 1 0 0 1 0-2h4a.997.997 0 0 1 1 1");
}
</style><g class="cuyn6tgcc"><path class="kpocw1b3q"/><path class="p2xxc7bno"/></g>`,
		"fallback": "coolicons:folder-share-corner-bulk-sharp",
	});
}

export default Component;
