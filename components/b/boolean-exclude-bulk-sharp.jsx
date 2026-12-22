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

.o-mu3fc-l {
  d: path("M15 2a1 1 0 0 1 1 1v5h5a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-5H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm-1 6V4H4v10h4V9a1 1 0 0 1 1-1Zm-4 8v4h10V10h-4v5a1 1 0 0 1-1 1Zm4-6h-4v4h4Z");
}

.thq1e2kaa {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15 2a1 1 0 0 1 1 1v5h5a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-5H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm-1 12v-4h-4v4Z");
}
</style><g class="cuyn6tgcc"><path class="thq1e2kaa"/><path class="o-mu3fc-l"/></g>`,
		"fallback": "coolicons:boolean-exclude-bulk-sharp",
	});
}

export default Component;
