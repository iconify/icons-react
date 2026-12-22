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
		"content": `<style>.aekro49_s {
  d: path("m6.293 7.293l1-1a.999.999 0 1 1 1.414 1.414l-1 1a.999.999 0 1 1-1.414-1.414M11 17v-.002a6 6 0 1 1 12-.004a6 6 0 0 1-12 .008Zm2.02.403a4 4 0 1 0 7.96-.806a4 4 0 0 0-7.96.806M19 18h-2a1 1 0 0 1-1-1v-2a1 1 0 0 1 2 0v1h1a1 1 0 0 1 0 2");
}

.cuyn6tgcc {
  fill: currentColor;
}

.t-cbaebse {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3.447 7.342a1.415 1.415 0 0 1 .185-2.607l7.103-2.367a1.499 1.499 0 0 1 1.897 1.897l-2.367 7.103a1.416 1.416 0 0 1-2.607.185L6.255 8.745Z");
}
</style><g class="cuyn6tgcc"><path class="t-cbaebse"/><path class="aekro49_s"/></g>`,
		"fallback": "coolicons:paper-plane-clock-corner-bulk-round",
	});
}

export default Component;
