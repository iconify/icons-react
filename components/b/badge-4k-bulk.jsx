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

.e5pzfxo_t {
  d: path("M7 11h2V9a1 1 0 0 1 2 0v6a1 1 0 0 1-2 0v-2H6a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0Zm8 4a1 1 0 0 1-2 0V9a1 1 0 0 1 2 0v1.586l2.293-2.293a.999.999 0 1 1 1.414 1.414L16.414 12l2.293 2.293a.999.999 0 1 1-1.414 1.414L15 13.414Z");
}

.trdjr4bpx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Z");
}
</style><g class="cuyn6tgcc"><path class="trdjr4bpx"/><path class="e5pzfxo_t"/></g>`,
		"fallback": "coolicons:badge-4k-bulk",
	});
}

export default Component;
