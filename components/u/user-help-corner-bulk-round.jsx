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

.e43xxeuwi {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m9.209 10.116l1.405 3.513A.998.998 0 0 1 13.686 22H3a1 1 0 0 1-1-1a7.002 7.002 0 0 1 10.499-6.065a1 1 0 0 1 .5.902c-.015.435.048.873.21 1.278Z");
}

.vf6cd8b7s {
  d: path("M15 16a3 3 0 1 1 3 3a1 1 0 0 1 0-2a1.001 1.001 0 0 0 .707-1.707a1 1 0 0 0-1.094-.215A.99.99 0 0 0 17 16a1 1 0 0 1-2 0M2 21a7 7 0 0 1 3.323-5.957a6.99 6.99 0 0 1 6.81-.304a1.002 1.002 0 0 1 .206 1.65a1 1 0 0 1-1.102.138A4.9 4.9 0 0 0 9 16a4.995 4.995 0 0 0-5 5a1 1 0 0 1-2 0m16-1h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="e43xxeuwi"/><path class="vf6cd8b7s"/></g>`,
		"fallback": "coolicons:user-help-corner-bulk-round",
	});
}

export default Component;
