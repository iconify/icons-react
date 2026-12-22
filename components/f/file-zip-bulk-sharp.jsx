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

.lu_7d_vcm {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm0 7h5l-5-5Z");
}

.occ9gqb2z {
  d: path("M19 10h-6a1 1 0 0 1-1-1V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-2h2.586L14 5.414Zm-6 6a1 1 0 0 1 .832 1.555L5.869 20H8a1 1 0 0 1 0 2H4a1 1 0 0 1-.832-1.555L6.131 16H4a1 1 0 0 1 0-2Zm5 7a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0Zm2-6a1 1 0 0 1 1-1h2a3 3 0 1 1 0 6h-1v1a1 1 0 0 1-2 0Zm2 1v2h1a1 1 0 0 0 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="lu_7d_vcm"/><path class="occ9gqb2z"/></g>`,
		"fallback": "coolicons:file-zip-bulk-sharp",
	});
}

export default Component;
