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

.ifesw-bzf {
  d: path("M2.293 21.293L16.032 7.554A6 6 0 0 0 6 12a1 1 0 0 1-2 0a8.003 8.003 0 0 1 13.447-5.862l3.846-3.845a.999.999 0 1 1 1.414 1.414l-19 19a.999.999 0 1 1-1.414-1.414");
}

.lbl_kt03d {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m9 16l-4 4H3a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1Zm6-1.757L18.243 11H21a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1Z");
}
</style><g class="cuyn6tgcc"><path class="lbl_kt03d"/><path class="ifesw-bzf"/></g>`,
		"fallback": "coolicons:headphones-off-bulk-sharp",
	});
}

export default Component;
