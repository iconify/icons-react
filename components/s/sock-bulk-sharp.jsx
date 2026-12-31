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
		"content": `<style>.ah9h7xbxq {
  d: path("M5 6h8a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2");
}

.c94z52meg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 3v5.586l3.707 3.707a5.6 5.6 0 0 1 1.279 1.913c.758 1.939.167 4.055-1.279 5.501a5.6 5.6 0 0 1-1.567 1.11c-1.24.59-2.65.671-3.934.169a5.6 5.6 0 0 1-1.913-1.279l-6-6A1 1 0 0 1 4 13V3a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1");
}

.cuyn6tgcc {
  fill: currentColor;
}
</style><g class="cuyn6tgcc"><path class="c94z52meg"/><path class="ah9h7xbxq"/></g>`,
		"fallback": "coolicons:sock-bulk-sharp",
	});
}

export default Component;
