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
		"content": `<style>.a98zccc8k {
  d: path("M6 12a6 6 0 1 1 12 0a6 6 0 0 1-12 0m5 3.875V12a1 1 0 0 1 2 0v3.875A4.002 4.002 0 0 0 12 8a4 4 0 0 0-1 7.875");
}

.cuyn6tgcc {
  fill: currentColor;
}

.u1w26fbez {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m5 5a5 5 0 1 0 .001 10.001A5 5 0 0 0 12 7");
}
</style><g class="cuyn6tgcc"><path class="u1w26fbez"/><path class="a98zccc8k"/></g>`,
		"fallback": "coolicons:gradient-angular-bulk-round",
	});
}

export default Component;
