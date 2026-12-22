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

.h6gz__btg {
  d: path("m4.424 6.01l3.283 3.283C8.261 9.847 9.248 10 10 10h4c.749 0 1.737-.152 2.293-.707l3.283-3.283a.999.999 0 1 1 1.414 1.414l-3.283 3.283C16.748 11.665 15.317 12 14 12h-4c-1.318 0-2.749-.335-3.707-1.293L3.01 7.424A.999.999 0 1 1 4.424 6.01m8.869 11.283L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1v-3c0-.265.105-.52.293-.707");
}

.iv51a4blx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20.125 11.875a3 3 0 0 0-1.95-.875h-.349a3 3 0 0 0-1.844.771l-.107.104l-4 4A3 3 0 0 0 11 18v1a1 1 0 0 1-1 1H7a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v2.336a1.002 1.002 0 0 1-1.707.707Z");
}
</style><g class="cuyn6tgcc"><path class="iv51a4blx"/><path class="h6gz__btg"/></g>`,
		"fallback": "coolicons:mail-edit-corner-bulk-round",
	});
}

export default Component;
