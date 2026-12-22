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

.hr51iubdw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 4h10a5 5 0 0 1 5 5v2a1 1 0 0 1-1 1h-4a3 3 0 0 0-2.125.875l-3 3A3 3 0 0 0 11 17.988v.03q-.002.373.09.734A1 1 0 0 1 10.121 20H7a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5");
}

.mu-xnvb-r {
  d: path("M3 8h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m8 6a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Zm11 2a3 3 0 0 1-3 3h-2.586l1.293 1.293a.999.999 0 1 1-1.414 1.414l-3-3a1 1 0 0 1 0-1.414l3-3a.999.999 0 1 1 1.414 1.414L16.414 17H19a1 1 0 0 0 1-1v-1a1 1 0 0 1 2 0Z");
}
</style><g class="cuyn6tgcc"><path class="hr51iubdw"/><path class="mu-xnvb-r"/></g>`,
		"fallback": "coolicons:credit-card-return-corner-bulk-round",
	});
}

export default Component;
