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
		"content": `<style>.b5x6ecbpj {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10.146 7.268L9.414 8l.868.868a3 3 0 0 1 3.839.339l.672.672a3 3 0 0 1 .339 3.839l.868.868l.732-.732a2.5 2.5 0 0 1 3.536 0l.378.378a2.5 2.5 0 0 1 0 3.536l-2.878 2.878a2.5 2.5 0 0 1-3.536 0l-.378-.378a2.5 2.5 0 0 1 0-3.536l.732-.732l-.868-.868a3 3 0 0 1-3.839-.339l-.672-.672a3 3 0 0 1-.339-3.839L8 9.414l-.732.732a2.5 2.5 0 0 1-3.536 0l-.378-.378a2.5 2.5 0 0 1 0-3.536l2.878-2.878a2.5 2.5 0 0 1 3.536 0l.378.378a2.5 2.5 0 0 1 0 3.536");
}

.cuyn6tgcc {
  fill: currentColor;
}

.u9t9celve {
  d: path("M9.207 16.207a.999.999 0 1 1-1.414-1.414l1.75-1.75a.999.999 0 1 1 1.414 1.414Zm-2.321 5.164a8 8 0 0 1-2.543-1.714a8 8 0 0 1-1.714-2.543A7.9 7.9 0 0 1 2 14a1 1 0 0 1 2 0a5.98 5.98 0 0 0 1.757 4.243A5.98 5.98 0 0 0 10 20a1 1 0 0 1 0 2a7.9 7.9 0 0 1-3.114-.629");
}
</style><g class="cuyn6tgcc"><path class="b5x6ecbpj"/><path class="u9t9celve"/></g>`,
		"fallback": "coolicons:satellite-bulk-round",
	});
}

export default Component;
