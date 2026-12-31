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

.rxtmbxbvl {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 13a9 9 0 0 1 9-9a9 9 0 0 1 9 9a9 9 0 0 1-9 9a9 9 0 0 1-9-9");
}

.vyf8utbsr {
  d: path("m2.293 5.293l3-3a.999.999 0 1 1 1.414 1.414l-3 3a.999.999 0 1 1-1.414-1.414m16.414-3l3 3a.999.999 0 1 1-1.414 1.414l-3-3a1 1 0 0 1 1.414-1.414M13 12h3a1 1 0 0 1 0 2h-3v3a1 1 0 0 1-2 0v-3H8a1 1 0 0 1 0-2h3V9a1 1 0 0 1 2 0Z");
}
</style><g class="cuyn6tgcc"><path class="rxtmbxbvl"/><path class="vyf8utbsr"/></g>`,
		"fallback": "coolicons:alarm-plus-bulk-sharp",
	});
}

export default Component;
