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

.mz8yfmbpl {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m10.114 10.636l-1.239 1.239A3 3 0 0 0 12 21a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1a6.97 6.97 0 0 1 1.219-3.947a7 7 0 0 1 10.923-.802a1 1 0 0 1-.028 1.385");
}

.pab55sbcu {
  d: path("M2 21a7 7 0 0 1 3.632-6.136a6.99 6.99 0 0 1 7.122.227a1 1 0 0 1 .037 1.663a1 1 0 0 1-1.111.025A4.9 4.9 0 0 0 9 16a4.995 4.995 0 0 0-5 5a1 1 0 0 1-2 0m20-2a1 1 0 0 1-2 0v-1.586l-4.293 4.293a.999.999 0 1 1-1.414-1.414L18.586 16H17a1 1 0 0 1 0-2h4a.997.997 0 0 1 1 1Z");
}
</style><g class="cuyn6tgcc"><path class="mz8yfmbpl"/><path class="pab55sbcu"/></g>`,
		"fallback": "coolicons:user-share-corner-bulk-sharp",
	});
}

export default Component;
