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

.du47hwb0t {
  d: path("m14.579 14.165l1.128 1.128a.999.999 0 1 1-1.414 1.414l-1.128-1.128a3.5 3.5 0 1 1 1.414-1.414m-4.462-1.081a1.501 1.501 0 0 0 2.765-1.167a1.5 1.5 0 1 0-2.765 1.167");
}

.qq7y_sbgc {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 20a6 6 0 0 1-.74-11.955C6.794 6.596 7.715 5.283 9 4.408a6.17 6.17 0 0 1 4.398-1.022a6 6 0 0 1 2.151.755c2.147 1.246 3.217 3.547 3.415 5.951A5.002 5.002 0 0 1 18 20Z");
}
</style><g class="cuyn6tgcc"><path class="qq7y_sbgc"/><path class="du47hwb0t"/></g>`,
		"fallback": "coolicons:cloud-search-bulk-round",
	});
}

export default Component;
