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

.nxgmomb5i {
  d: path("M3.707 4.293L9.414 10h5.172l1.824-1.824l.001-.001l3.882-3.882a.999.999 0 1 1 1.414 1.414l-6 6A1 1 0 0 1 15 12H9a1 1 0 0 1-.707-.293l-6-6a.999.999 0 1 1 1.414-1.414m9.586 13l4-4a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-4 4A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1v-3c0-.265.105-.52.293-.707");
}

.tqhkioblp {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20.125 11.875a3 3 0 0 0-1.95-.875h-.349a3 3 0 0 0-1.844.771l-.107.104l-4 4A3 3 0 0 0 11 18v1a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v6.336a1.002 1.002 0 0 1-1.707.707Z");
}
</style><g class="cuyn6tgcc"><path class="tqhkioblp"/><path class="nxgmomb5i"/></g>`,
		"fallback": "coolicons:mail-edit-corner-bulk-sharp",
	});
}

export default Component;
