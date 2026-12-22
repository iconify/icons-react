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

.n9hny0bjr {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 12a5 5 0 1 1 10.001.001A5 5 0 0 1 7 12");
}

.u32licp_r {
  d: path("M7.393 10.053a5.001 5.001 0 1 1 9.213 3.896a5.001 5.001 0 0 1-9.213-3.896m1.842 3.114a3.002 3.002 0 0 0 5.529-2.334a3.001 3.001 0 0 0-5.529 2.334");
}
</style><g class="cuyn6tgcc"><path class="n9hny0bjr"/><path class="u32licp_r"/></g>`,
		"fallback": "coolicons:circle-small-bulk-round",
	});
}

export default Component;
