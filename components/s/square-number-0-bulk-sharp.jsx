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
		"content": `<style>.a8t_ztbqh {
  d: path("M9 15V9a3 3 0 1 1 6 0v6a3 3 0 1 1-6 0m2-6v6a1 1 0 0 0 2 0V9a1 1 0 0 0-2 0");
}

.bpp7y5g_r {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Z");
}

.cuyn6tgcc {
  fill: currentColor;
}
</style><g class="cuyn6tgcc"><path class="bpp7y5g_r"/><path class="a8t_ztbqh"/></g>`,
		"fallback": "coolicons:square-number-0-bulk-sharp",
	});
}

export default Component;
