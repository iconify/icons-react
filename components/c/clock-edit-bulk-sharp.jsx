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

.p16lm859a {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m16.875 12.875l-4 4A3 3 0 0 0 12 19a1 1 0 0 1-1 1a9 9 0 1 1 9-9a1 1 0 0 1-1 1a3 3 0 0 0-2.125.875");
}

.u9mxs-idw {
  d: path("M18 11a7 7 0 0 0-5.612-6.861A7 7 0 0 0 4.55 8.276a6.99 6.99 0 0 0 1.5 7.674A6.97 6.97 0 0 0 11 18a1 1 0 0 1 0 2A9 9 0 0 1 6.028 3.498a9 9 0 0 1 8.476-.79A8.99 8.99 0 0 1 20 11a1 1 0 0 1-2 0m-6-4v3h2a1 1 0 0 1 0 2h-3a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0m5 15h-2a1 1 0 0 1-1-1v-2c0-.265.105-.52.293-.707l4-4a1 1 0 0 1 1.414 0l2 2a1 1 0 0 1 0 1.414l-4 4A1 1 0 0 1 17 22");
}
</style><g class="cuyn6tgcc"><path class="p16lm859a"/><path class="u9mxs-idw"/></g>`,
		"fallback": "coolicons:clock-edit-bulk-sharp",
	});
}

export default Component;
