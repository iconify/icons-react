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

.i-fl6rbmv {
  d: path("M14 16a1 1 0 0 1 1-1c.883 0 1.72-.349 2.445-.832a1 1 0 0 1 1.11 0c.725.483 1.562.832 2.445.832a1 1 0 0 1 1 1v1c-.001 2.409-1.487 4.011-3.606 4.919a1 1 0 0 1-.788 0C15.487 21.011 14.001 19.409 14 17Z");
}

.ubl5fubtn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 3h7c.265 0 .52.105.707.293L12.414 5H21a1 1 0 0 1 1 1v5.779a1.002 1.002 0 0 1-1.316.949l-1.667-.556a3 3 0 0 0-2.684.328a4 4 0 0 1-.488.287A1.96 1.96 0 0 1 15 13a2.99 2.99 0 0 0-3 3v1a7.1 7.1 0 0 0 .49 2.633a.998.998 0 0 1-.93 1.367H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1");
}
</style><g class="cuyn6tgcc"><path class="ubl5fubtn"/><path class="i-fl6rbmv"/></g>`,
		"fallback": "coolicons:folder-shield-corner-bulk-sharp",
	});
}

export default Component;
