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
		"content": `<style>.bf3-zbcyb {
  d: path("M14 7a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Zm-4 4a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Zm3.293 7.293l5-5a1 1 0 0 1 1.414 0l2 2a1 1 0 0 1 0 1.414l-5 5a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 0-1.414");
}

.cuyn6tgcc {
  fill: currentColor;
}

.ybitkes-a {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 2h18a1 1 0 0 1 1 1v7.529a1 1 0 0 1-1.499.867a3.01 3.01 0 0 0-3.626.479l-5 5a3 3 0 0 0-.481.626a1 1 0 0 1-.865.499H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1");
}
</style><g class="cuyn6tgcc"><path class="ybitkes-a"/><path class="bf3-zbcyb"/></g>`,
		"fallback": "coolicons:chalkboard-text-bulk-sharp",
	});
}

export default Component;
