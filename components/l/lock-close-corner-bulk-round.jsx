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
		"content": `<style>.cueb7zb_r {
  d: path("M17 7v2a1 1 0 0 1-2 0V7a3 3 0 1 0-6 0v2a1 1 0 0 1-2 0V7a5 5 0 0 1 10 0m-.293 8.293L18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}

.cuyn6tgcc {
  fill: currentColor;
}

.n6sj7u81w {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 8h8a5.004 5.004 0 0 1 4.841 3.749A1 1 0 0 1 19.873 13h-3.854A2.993 2.993 0 0 0 13 16.019V20c-.002.252.028.507.09.751A1 1 0 0 1 12.121 22H8a5 5 0 0 1-5-5v-4a5 5 0 0 1 5-5");
}
</style><g class="cuyn6tgcc"><path class="n6sj7u81w"/><path class="cueb7zb_r"/></g>`,
		"fallback": "coolicons:lock-close-corner-bulk-round",
	});
}

export default Component;
