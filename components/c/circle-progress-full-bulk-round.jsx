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

.en863z41b {
  d: path("M6.472 9.664a6.001 6.001 0 1 1 11.055 4.674A6.001 6.001 0 0 1 6.472 9.664m1.842 3.893a4.001 4.001 0 1 0 7.37-3.116a4.001 4.001 0 0 0-7.37 3.116");
}

.riis51qtn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12");
}
</style><g class="cuyn6tgcc"><path class="riis51qtn"/><path class="en863z41b"/></g>`,
		"fallback": "coolicons:circle-progress-full-bulk-round",
	});
}

export default Component;
