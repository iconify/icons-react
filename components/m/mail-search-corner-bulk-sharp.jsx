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

.ome99gbnt {
  d: path("M3.707 4.293L9.414 10h5.172l5.707-5.707a.999.999 0 1 1 1.414 1.414l-6 6A1 1 0 0 1 15 12H9a1 1 0 0 1-.707-.293l-6-6a.999.999 0 1 1 1.414-1.414m17.614 15.614l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-1.626-1.218a1.83 1.83 0 1 0-3.39-1.376a1.83 1.83 0 0 0 3.39 1.376");
}

.rp4m0objr {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11.239 20H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v6.859a1 1 0 0 1-1.439.898a5.8 5.8 0 0 0-3.078-.568a5.8 5.8 0 0 0-2.928 1.103a5.7 5.7 0 0 0-1.938 2.457a5.73 5.73 0 0 0-.389 3.104a.998.998 0 0 1-.989 1.147");
}
</style><g class="cuyn6tgcc"><path class="rp4m0objr"/><path class="ome99gbnt"/></g>`,
		"fallback": "coolicons:mail-search-corner-bulk-sharp",
	});
}

export default Component;
