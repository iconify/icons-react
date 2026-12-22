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

.js92_dbpd {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 3h18a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1m8.53 18H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h9.344a1 1 0 0 1 1 1v.923c.024.312-.1.618-.335.826a3.006 3.006 0 0 0-.613 3.752A.997.997 0 0 1 11.53 21");
}

.yr1z6sbvb {
  d: path("M7 8a1 1 0 1 1 0-2a1 1 0 0 1 0 2m12 13a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0v2h2a1 1 0 0 1 0 2h-2ZM7 18a1 1 0 1 1 0-2a1 1 0 0 1 0 2");
}
</style><g class="cuyn6tgcc"><path class="js92_dbpd"/><path class="yr1z6sbvb"/></g>`,
		"fallback": "coolicons:server-plus-corner-bulk-sharp",
	});
}

export default Component;
