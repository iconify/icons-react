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

.ihsr9ubpt {
  d: path("M7 8a1 1 0 1 1 0-2a1 1 0 0 1 0 2m0 10a1 1 0 1 1 0-2a1 1 0 0 1 0 2m14-2a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2Z");
}

.iunrn0y5c {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 3h18a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1m9.347 18H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h9.347a1 1 0 0 1 .662 1.749a2.9 2.9 0 0 0-.745 1.015c-.175.388-.265.81-.264 1.236c-.001.426.089.848.264 1.236c.172.388.426.734.745 1.015A.999.999 0 0 1 12.347 21");
}
</style><g class="cuyn6tgcc"><path class="iunrn0y5c"/><path class="ihsr9ubpt"/></g>`,
		"fallback": "coolicons:server-minus-corner-bulk-sharp",
	});
}

export default Component;
