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

.o5nimib6k {
  d: path("M7.236 7.832a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338m2.057 1.875a.999.999 0 1 0 1.414-1.414a.999.999 0 1 0-1.414 1.414M18 15.229a3 3 0 0 1 1.781-.604c.857 0 1.674.421 2.033 1.224a2.2 2.2 0 0 1 .186.901c-.001 1.587-1.757 2.865-3.027 3.606a9 9 0 0 1-.526.288a1 1 0 0 1-.894 0a11 11 0 0 1-1.653-1.032c-.9-.675-1.899-1.65-1.9-2.862c0-.614.245-1.209.719-1.609c.844-.71 2.095-.634 3.006-.095q.142.084.275.183");
}

.v7cqigbkf {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M16.86 12.62h-.641a4.5 4.5 0 0 0-1.394.216C13.105 13.394 12 14.947 12 16.75c0 .832.242 1.639.674 2.348a1 1 0 0 1-.203 1.28a20 20 0 0 1-1.915 1.453a1 1 0 0 1-1.111.001c-1.854-1.237-3.557-2.817-4.876-4.616a14 14 0 0 1-1.832-3.314A10.9 10.9 0 0 1 2 10a7.9 7.9 0 0 1 .629-3.114a8.02 8.02 0 0 1 4.257-4.257a8.004 8.004 0 0 1 10.485 4.257c.668 1.58.765 3.233.474 4.905a1 1 0 0 1-.985.829");
}
</style><g class="cuyn6tgcc"><path class="v7cqigbkf"/><path class="o5nimib6k"/></g>`,
		"fallback": "coolicons:map-pin-heart-corner-bulk-sharp",
	});
}

export default Component;
