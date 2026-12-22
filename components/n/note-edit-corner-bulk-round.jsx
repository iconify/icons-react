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

.vddrqkb7g {
  d: path("M13 18c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1Z");
}

.zpqtaib4i {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m15.875 11.875l-4 4A3 3 0 0 0 11 18v2a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v2.529a1 1 0 0 1-1.499.867a3.01 3.01 0 0 0-3.626.479");
}
</style><g class="cuyn6tgcc"><path class="zpqtaib4i"/><path class="vddrqkb7g"/></g>`,
		"fallback": "coolicons:note-edit-corner-bulk-round",
	});
}

export default Component;
