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
		"content": `<style>.bx7d5ub7f {
  d: path("M11 8a2 2 0 1 1 3.999-.001A2 2 0 0 1 11 8m-8.707 7.293l4-4a2.415 2.415 0 0 1 3.414 0l2.737 2.737a.999.999 0 1 1-1.414 1.414l-2.737-2.737a.415.415 0 0 0-.586 0l-4 4a.999.999 0 1 1-1.414-1.414m19.028 4.614l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}

.cg7r2bcge {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 2h14a3 3 0 0 1 3 3v6.859a1 1 0 0 1-1.439.899a5.833 5.833 0 0 0-7.803 7.803A1 1 0 0 1 11.859 22H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3");
}

.cuyn6tgcc {
  fill: currentColor;
}
</style><g class="cuyn6tgcc"><path class="cg7r2bcge"/><path class="bx7d5ub7f"/></g>`,
		"fallback": "coolicons:image-search-corner-bulk",
	});
}

export default Component;
