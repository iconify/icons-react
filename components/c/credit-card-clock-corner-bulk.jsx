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
		"content": `<style>.a8xoo_qqw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 4h14a3 3 0 0 1 3 3v2a2 2 0 0 1-2 2h-2a7 7 0 0 0-6.952 7.875A1 1 0 0 1 10.056 20H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3");
}

.cuyn6tgcc {
  fill: currentColor;
}

.takl6nfnl {
  d: path("M3 8h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m10 10v-.002a5 5 0 1 1 10-.003a5 5 0 0 1-10 .007Zm-6-4h3.25a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m8.033 4.451a3 3 0 1 0 5.932-.902a3 3 0 0 0-5.932.902M19 19h-1a1 1 0 0 1-1-1v-1a1 1 0 0 1 2 0a1 1 0 0 1 0 2");
}
</style><g class="cuyn6tgcc"><path class="a8xoo_qqw"/><path class="takl6nfnl"/></g>`,
		"fallback": "coolicons:credit-card-clock-corner-bulk",
	});
}

export default Component;
