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

.rxe6jcb-x {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 3h16a1 1 0 0 1 1 1v6.529a1 1 0 0 1-1.499.867a3.01 3.01 0 0 0-3.626.479l-4 4A3 3 0 0 0 11 18v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1");
}

.zb7jyvovn {
  d: path("M13 21v-3c0-.265.105-.52.293-.707l4-4a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-4 4A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><g class="cuyn6tgcc"><path class="rxe6jcb-x"/><path class="zb7jyvovn"/></g>`,
		"fallback": "coolicons:note-edit-corner-bulk-sharp",
	});
}

export default Component;
