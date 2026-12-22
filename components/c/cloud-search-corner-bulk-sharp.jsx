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
		"content": `<style>.craoashfh {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 20a6 6 0 0 1-.74-11.955C6.794 6.596 7.715 5.283 9 4.408a6.17 6.17 0 0 1 4.398-1.022a6 6 0 0 1 2.151.755c2.147 1.246 3.217 3.546 3.414 5.951c.406.079.8.209 1.173.386a1 1 0 0 1-.678 1.872a5.76 5.76 0 0 0-2.845-.019a5.74 5.74 0 0 0-2.514 1.329a5.74 5.74 0 0 0-1.588 2.361a5.76 5.76 0 0 0-.283 2.833a.998.998 0 0 1-.989 1.146Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.fkaciwbhb {
  d: path("M19.907 21.321a3.83 3.83 0 1 1 1.414-1.414l1.386 1.386a.999.999 0 1 1-1.414 1.414Zm-.614-2.028a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}
</style><g class="cuyn6tgcc"><path class="craoashfh"/><path class="fkaciwbhb"/></g>`,
		"fallback": "coolicons:cloud-search-corner-bulk-sharp",
	});
}

export default Component;
