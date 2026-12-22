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

.ht02xpbux {
  d: path("M7 9a3 3 0 1 1 6 0a3 3 0 0 1-6 0m2 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m6.707 8.293L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}

.taiaysbxv {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.051 17.409l-1.089 3.862a.998.998 0 0 1-1.517.561a20 20 0 0 1-2.482-1.956C4.192 17.322 2.001 13.878 2 10a7.9 7.9 0 0 1 .629-3.114a8.02 8.02 0 0 1 4.257-4.257a8.004 8.004 0 0 1 10.485 4.257c.418.985.632 2.044.629 3.114c0 1.571-.367 3.118-1.004 4.551a1 1 0 0 1-1.184.556a3 3 0 0 0-3.746 2.246z");
}
</style><g class="cuyn6tgcc"><path class="taiaysbxv"/><path class="ht02xpbux"/></g>`,
		"fallback": "coolicons:map-pin-check-corner-bulk-round",
	});
}

export default Component;
