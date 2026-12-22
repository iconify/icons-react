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

.e__g2993w {
  d: path("M7 8a1 1 0 1 1 0-2a1 1 0 0 1 0 2m14.321 11.907l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414M7 18a1 1 0 1 1 0-2a1 1 0 0 1 0 2m12.695.689a1.83 1.83 0 1 0-3.39-1.376a1.83 1.83 0 0 0 3.39 1.376");
}

.u0nfy3b9u {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 3h18a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1m0 10h9.458a1 1 0 0 1 .811 1.585a5.76 5.76 0 0 0-1.024 2.462c-.149.889-.091 1.8.176 2.661A1 1 0 0 1 11.465 21H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1");
}
</style><g class="cuyn6tgcc"><path class="u0nfy3b9u"/><path class="e__g2993w"/></g>`,
		"fallback": "coolicons:server-search-corner-bulk-sharp",
	});
}

export default Component;
