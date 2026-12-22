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

.yrpn1okqa {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m4.414 8l2.293 2.293a.999.999 0 1 1-1.414 1.414l-3-3a1 1 0 0 1 0-1.414l3-3a.999.999 0 1 1 1.414 1.414Z");
}

.zt82uj9gl {
  d: path("M16 21a1 1 0 0 1-1-1v-5h-5a1 1 0 0 1-1-1V9H3a1 1 0 0 1 0-2h7a1 1 0 0 1 1 1v5h5a1 1 0 0 1 1 1v5h4a1 1 0 0 1 0 2Z");
}
</style><g class="cuyn6tgcc"><path class="yrpn1okqa"/><path class="zt82uj9gl"/></g>`,
		"fallback": "coolicons:rollback-bulk-sharp",
	});
}

export default Component;
