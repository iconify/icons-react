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

.h47swp9yy {
  d: path("m3.707 1.293l19 19a.999.999 0 1 1-1.414 1.414L13 13.414V18a1 1 0 0 1-2 0v-6.586L2.293 2.707a.999.999 0 1 1 1.414-1.414m2.586 10.414l-3-3a.999.999 0 1 1 1.414-1.414l3 3a.999.999 0 1 1-1.414 1.414M3 12h4a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m14.293-2.707l2-2a.999.999 0 1 1 1.414 1.414l-2 2l-.012.012l-1.367 1.367l-1.414-1.414l1.367-1.367zm-8.586 7.414l-3 3a.999.999 0 1 1-1.414-1.414l3-3a.999.999 0 1 1 1.414 1.414");
}

.qkoafxb0s {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9.295 4.053a4 4 0 0 1 6.613 2.087A3 3 0 0 1 18 9v2.414l-.672.672ZM7.438 6.438l9.686 9.686A6 6 0 0 1 6 13V9c0-1.047.544-2.018 1.438-2.562");
}
</style><g class="cuyn6tgcc"><path class="qkoafxb0s"/><path class="h47swp9yy"/></g>`,
		"fallback": "coolicons:bug-off-bulk-round",
	});
}

export default Component;
