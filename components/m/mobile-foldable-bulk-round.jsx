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

.o2c7wm_cl {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M22 7.263v9.474a4 4 0 0 1-2.901 3.846l-4.555 1.302a3 3 0 0 1-.824.115h-3.44q-.42 0-.824-.115l-4.555-1.302A4 4 0 0 1 2 16.737V7.263a4 4 0 0 1 2.901-3.846l4.555-1.302Q9.86 2 10.28 2h3.44q.42 0 .824.115l4.555 1.302A4 4 0 0 1 22 7.263");
}

.oxlegdb9v {
  d: path("M13 21a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0ZM6.01 6a1 1 0 0 1 0 2H6a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="o2c7wm_cl"/><path class="oxlegdb9v"/></g>`,
		"fallback": "coolicons:mobile-foldable-bulk-round",
	});
}

export default Component;
