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
		"content": `<style>.c_ytrhbmz {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 4h14a1 1 0 0 1 1 1v6.239a1 1 0 0 1-1.146.989a5.834 5.834 0 0 0-6.666 5.257a5.74 5.74 0 0 0 .569 3.076a.998.998 0 0 1-.898 1.439H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1");
}

.cuyn6tgcc {
  fill: currentColor;
}

.k2i_lxb0d {
  d: path("M8 7V3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1m13.321 12.907l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-1.626-1.218a1.83 1.83 0 1 0-3.39-1.376a1.83 1.83 0 0 0 3.39 1.376");
}
</style><g class="cuyn6tgcc"><path class="c_ytrhbmz"/><path class="k2i_lxb0d"/></g>`,
		"fallback": "coolicons:clipboard-search-corner-bulk-sharp",
	});
}

export default Component;
