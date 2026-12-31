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

.qe52-w8tb {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 21V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1M12 7a5 5 0 1 0 .001 10.001A5 5 0 0 0 12 7");
}
</style><g class="cuyn6tgcc"><path class="qe52-w8tb"/><path class="a98zccc8k"/></g>`,
		"fallback": "coolicons:gradient-angular-bulk-sharp",
	});
}

export default Component;
