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

.hev_gc3ic {
  d: path("M16.317 18.787A1.83 1.83 0 0 1 13.764 21l-1.317-.659a1 1 0 0 0-.894.001L10.236 21a1.829 1.829 0 0 1-2.553-2.213l1.368-4.103a1.001 1.001 0 0 1 1.898.632l-1.237 3.711l.947-.475a3 3 0 0 1 2.682.001l.947.474l-1.237-3.711a1.001 1.001 0 0 1 1.898-.632Z");
}

.wph_ofl5s {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m15.14 15.258l1.176 3.528A1.83 1.83 0 0 1 13.764 21l-1.317-.658a1 1 0 0 0-.894 0L10.236 21a1.83 1.83 0 0 1-2.552-2.214l1.176-3.528A7.003 7.003 0 0 1 12 2a7.002 7.002 0 0 1 3.14 13.258");
}
</style><g class="cuyn6tgcc"><path class="wph_ofl5s"/><path class="hev_gc3ic"/></g>`,
		"fallback": "coolicons:award-bulk-round",
	});
}

export default Component;
