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

.ojpk5ce4a {
  d: path("M4 7h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2m17 9a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2Z");
}

.yh0ca51qa {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m3.106 7.553l1-2C4.847 4.072 6.31 3.001 8 3h8c1.69.001 3.153 1.072 3.894 2.552l1 2.001c.07.139.106.292.106.447v5a1 1 0 0 1-1 1h-5a2.94 2.94 0 0 0-1.709.531a2.998 2.998 0 0 0-.281 4.72A1 1 0 0 1 12.347 21H8a5 5 0 0 1-5-5V8c0-.155.036-.308.106-.447");
}
</style><g class="cuyn6tgcc"><path class="yh0ca51qa"/><path class="ojpk5ce4a"/></g>`,
		"fallback": "coolicons:package-minus-corner-bulk-round",
	});
}

export default Component;
