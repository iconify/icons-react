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

.gavalx-bz {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10.707 3.293L12.414 5H19a3 3 0 0 1 3 3v2.797a1 1 0 0 1-1.499.866A4.95 4.95 0 0 0 18.237 11a4.94 4.94 0 0 0-2.316.447a4.95 4.95 0 0 0-1.855 1.457a4.94 4.94 0 0 0-.981 2.144c-.031.16-.101.31-.203.437A4.02 4.02 0 0 0 12 18v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h5c.265 0 .52.105.707.293");
}

.ljt4mvgou {
  d: path("M15 16.267V16a3 3 0 1 1 6 0v.267A2 2 0 0 1 22 18v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2c0-.715.38-1.376 1-1.733M17 16h2a1 1 0 0 0-2 0");
}
</style><g class="cuyn6tgcc"><path class="gavalx-bz"/><path class="ljt4mvgou"/></g>`,
		"fallback": "coolicons:folder-lock-corner-bulk",
	});
}

export default Component;
