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

.l1-4cw-bd {
  d: path("m13.293 9.293l7-7a.999.999 0 1 1 1.414 1.414L20.414 5l1.293 1.293a.999.999 0 1 1-1.414 1.414L19 6.414L17.414 8l1.293 1.293a.999.999 0 1 1-1.414 1.414L16 9.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414m-10.586-6l18 18a.999.999 0 1 1-1.414 1.414l-5.824-5.824l-.001-.001L1.293 4.707a.999.999 0 1 1 1.414-1.414");
}

.vq409dwsi {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m8 10l6 6a6 6 0 1 1-6-6");
}
</style><g class="cuyn6tgcc"><path class="vq409dwsi"/><path class="l1-4cw-bd"/></g>`,
		"fallback": "coolicons:key-off-bulk-round",
	});
}

export default Component;
