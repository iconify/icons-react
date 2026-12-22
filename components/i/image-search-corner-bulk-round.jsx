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

.e59y-9rhw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 2h10a5 5 0 0 1 5 5v4.859a1 1 0 0 1-1.439.899a5.833 5.833 0 0 0-7.803 7.803A1 1 0 0 1 11.859 22H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5");
}

.v6ig4qbdw {
  d: path("M11 8a2 2 0 1 1 3.999-.001A2 2 0 0 1 11 8m-8.707 7.293l3-3a3.83 3.83 0 0 1 5.414 0l1.737 1.737a.999.999 0 1 1-1.414 1.414l-1.737-1.737a1.83 1.83 0 0 0-2.586 0l-3 3a.999.999 0 1 1-1.414-1.414m19.028 4.614l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}
</style><g class="cuyn6tgcc"><path class="e59y-9rhw"/><path class="v6ig4qbdw"/></g>`,
		"fallback": "coolicons:image-search-corner-bulk-round",
	});
}

export default Component;
