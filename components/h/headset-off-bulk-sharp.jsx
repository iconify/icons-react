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

.e3141hbkr {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m9 16l-2 2H3a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1Zm7-7l-1 1a1 1 0 0 1 1-1m4.243 0H21a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-2.757Z");
}

.m-70c5bym {
  d: path("m18.394 5.191l2.899-2.898a.999.999 0 1 1 1.414 1.414l-19 19a.999.999 0 1 1-1.414-1.414L16.961 6.624a6 6 0 0 0-8.938-1.117A5.97 5.97 0 0 0 6 10a1 1 0 0 1-2 0a8.001 8.001 0 0 1 14.394-4.809M20 15a1 1 0 0 1 2 0v6a1 1 0 0 1-1 1h-8a1 1 0 0 1 0-2h7Z");
}
</style><g class="cuyn6tgcc"><path class="e3141hbkr"/><path class="m-70c5bym"/></g>`,
		"fallback": "coolicons:headset-off-bulk-sharp",
	});
}

export default Component;
