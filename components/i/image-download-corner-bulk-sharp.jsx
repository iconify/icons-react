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

.lwgqp1bbg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 2h18a1 1 0 0 1 1 1v9.336a1.002 1.002 0 0 1-1.707.707l-.168-.168A3 3 0 0 0 18 12h-.018c-.79 0-1.548.314-2.106.874l-3.001 3.001a3.006 3.006 0 0 0 0 4.25l.168.168A1 1 0 0 1 12.336 22H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1");
}

.v6d6umawk {
  d: path("M11 8a2 2 0 1 1 3.999-.001A2 2 0 0 1 11 8m-8.707 7.293l5-5a1 1 0 0 1 1.414 0l4.172 4.172a.999.999 0 1 1-1.414 1.414L8 12.414l-4.293 4.293a.999.999 0 1 1-1.414-1.414m15 6.414l-3-3a1 1 0 0 1 1.414-1.414L17 18.586V15a1 1 0 0 1 2 0v3.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0");
}
</style><g class="cuyn6tgcc"><path class="lwgqp1bbg"/><path class="v6d6umawk"/></g>`,
		"fallback": "coolicons:image-download-corner-bulk-sharp",
	});
}

export default Component;
