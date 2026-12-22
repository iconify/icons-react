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

.fmt_m8bxp {
  d: path("M9 13V7a1.536 1.536 0 0 1 2.387-1.277l4.336 2.89a1.67 1.67 0 0 1 0 2.774l-4.336 2.89A1.536 1.536 0 0 1 9 13m-6 7h3a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m7 0h4a1 1 0 0 1 0 2h-4a1 1 0 0 1 0-2m8 0h3a1 1 0 0 1 0 2h-3a1 1 0 0 1 0-2");
}

.q-ww95bmn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="q-ww95bmn"/><path class="fmt_m8bxp"/></g>`,
		"fallback": "coolicons:chapters-bulk-round",
	});
}

export default Component;
