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

.suzlo0fns {
  d: path("M17.45 8.276A7.001 7.001 0 1 0 11 18a1 1 0 0 1 0 2a8.9 8.9 0 0 1-3.504-.708a8.9 8.9 0 0 1-2.86-1.928a9 9 0 0 1-.002-12.726a9.01 9.01 0 0 1 9.87-1.93A8.99 8.99 0 0 1 20 11a1 1 0 0 1-2 0a6.9 6.9 0 0 0-.55-2.724M12 10h2a1 1 0 0 1 0 2h-3a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0Zm7.907 11.321a3.83 3.83 0 1 1 1.414-1.414l1.386 1.386a.999.999 0 1 1-1.414 1.414Zm-.614-2.028a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}

.ue01d7bkw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M18.855 12.227a5.838 5.838 0 0 0-6.628 6.628a1 1 0 0 1-.96 1.145a9.002 9.002 0 1 1 .713-17.947A9.007 9.007 0 0 1 20 11.267a1 1 0 0 1-1.145.96");
}
</style><g class="cuyn6tgcc"><path class="ue01d7bkw"/><path class="suzlo0fns"/></g>`,
		"fallback": "coolicons:clock-search-bulk-sharp",
	});
}

export default Component;
