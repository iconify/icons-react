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

.e30-xfmwg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 3h7c.265 0 .52.105.707.293L12.414 5H21a1 1 0 0 1 1 1v5.336a1.002 1.002 0 0 1-1.707.707l-.168-.168a3.006 3.006 0 0 0-4.25 0l-4 4A3 3 0 0 0 11 18v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1");
}

.zb7jyvovn {
  d: path("M13 21v-3c0-.265.105-.52.293-.707l4-4a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-4 4A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><g class="cuyn6tgcc"><path class="e30-xfmwg"/><path class="zb7jyvovn"/></g>`,
		"fallback": "coolicons:folder-edit-corner-bulk-sharp",
	});
}

export default Component;
