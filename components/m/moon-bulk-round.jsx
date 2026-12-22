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

.he95zpy8e {
  d: path("M21.214 15.893c-2.15 5.087-8.018 7.468-13.106 5.319S.637 13.195 2.786 8.107A9.99 9.99 0 0 1 12 2a1 1 0 0 1 .625 1.781a5.403 5.403 0 1 0 7.594 7.594A1.002 1.002 0 0 1 22 12a9.9 9.9 0 0 1-.786 3.893m-1.599-1.43a7.41 7.41 0 0 1-8.85-1.225a7.41 7.41 0 0 1-1.228-8.853a8.004 8.004 0 0 0-5.494 8.446a8 8 0 0 0 7.122 7.125a8.01 8.01 0 0 0 8.45-5.493");
}

.l7ij41ifm {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12S6.477 2 12 2a1 1 0 0 1 .625 1.781a5.4 5.4 0 0 0 0 8.438a5.403 5.403 0 0 0 7.594-.844A1.002 1.002 0 0 1 22 12");
}
</style><g class="cuyn6tgcc"><path class="l7ij41ifm"/><path class="he95zpy8e"/></g>`,
		"fallback": "coolicons:moon-bulk-round",
	});
}

export default Component;
