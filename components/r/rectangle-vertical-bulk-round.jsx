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

.dji0kcbys {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 7a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5Z");
}

.g6gdqaccw {
  d: path("M11 2h2a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5M8 17a3 3 0 0 0 3 3h2c.796 0 1.559-.316 2.121-.879A3 3 0 0 0 16 17V7a3 3 0 0 0-3-3h-2a3 3 0 0 0-3 3Z");
}
</style><g class="cuyn6tgcc"><path class="dji0kcbys"/><path class="g6gdqaccw"/></g>`,
		"fallback": "coolicons:rectangle-vertical-bulk-round",
	});
}

export default Component;
