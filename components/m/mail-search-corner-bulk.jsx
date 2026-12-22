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

.sutk7iucr {
  d: path("m4.293 4.879l4.414 4.414c.315.315.825.707 1.293.707h4c.468 0 .976-.39 1.293-.707l4.414-4.414a.999.999 0 1 1 1.414 1.414l-4.414 4.414C15.991 11.423 15.039 12 14 12h-4c-1.039 0-1.991-.577-2.707-1.293L2.879 6.293a.999.999 0 1 1 1.414-1.414m17.028 15.028l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-1.626-1.218a1.83 1.83 0 1 0-3.39-1.376a1.83 1.83 0 0 0 3.39 1.376");
}

.ux0wk3e-m {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11.239 20H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v4.859a1 1 0 0 1-1.439.898a5.8 5.8 0 0 0-3.078-.568a5.8 5.8 0 0 0-2.928 1.103a5.7 5.7 0 0 0-1.938 2.457a5.73 5.73 0 0 0-.389 3.104a.998.998 0 0 1-.989 1.147");
}
</style><g class="cuyn6tgcc"><path class="ux0wk3e-m"/><path class="sutk7iucr"/></g>`,
		"fallback": "coolicons:mail-search-corner-bulk",
	});
}

export default Component;
