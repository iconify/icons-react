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
		"content": `<style>.bw6uddcse {
  d: path("M21 7a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm-7.707 10.293L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1v-3c0-.265.105-.52.293-.707");
}

.cuyn6tgcc {
  fill: currentColor;
}

.kdkifac4q {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 3h14a3 3 0 0 1 3 3v5.336a1.002 1.002 0 0 1-1.707.707l-.168-.168a3.006 3.006 0 0 0-4.25 0l-4 4A3 3 0 0 0 11 18v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3");
}
</style><g class="cuyn6tgcc"><path class="kdkifac4q"/><path class="bw6uddcse"/></g>`,
		"fallback": "coolicons:window-edit-corner-bulk",
	});
}

export default Component;
