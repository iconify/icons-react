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

.n3ea6gw5u {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 9a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 20H7a5 5 0 0 1-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="n3ea6gw5u"/><path class="e5pzfxo_t"/></g>`,
		"fallback": "coolicons:badge-4k-bulk-round",
	});
}

export default Component;
