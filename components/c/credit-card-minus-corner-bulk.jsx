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

.siraw93_w {
  d: path("M3 8h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m8 6a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Zm10 2a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2Z");
}

.u40veubgi {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 4h14a3 3 0 0 1 3 3v6a1 1 0 0 1-1 1h-6a2.996 2.996 0 0 0-3.005 2.999a2.96 2.96 0 0 0 .401 1.502A1 1 0 0 1 11.529 20H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3");
}
</style><g class="cuyn6tgcc"><path class="u40veubgi"/><path class="siraw93_w"/></g>`,
		"fallback": "coolicons:credit-card-minus-corner-bulk",
	});
}

export default Component;
