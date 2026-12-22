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
		"content": `<style>.a5gceqbyy {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 4h10a5 5 0 0 1 5 5v3.347a1 1 0 0 1-1.747.665a2.996 2.996 0 0 0-4.4-.114a2.95 2.95 0 0 0-.781 1.425a1 1 0 0 1-.749.749a3.007 3.007 0 0 0-2.233 3.678a1 1 0 0 1-.968 1.25H7a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5");
}

.cuyn6tgcc {
  fill: currentColor;
}

.uc89bulzb {
  d: path("M3 8h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m8 6a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Zm8 7a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0v2h2a1 1 0 0 1 0 2h-2Z");
}
</style><g class="cuyn6tgcc"><path class="a5gceqbyy"/><path class="uc89bulzb"/></g>`,
		"fallback": "coolicons:credit-card-plus-corner-bulk-round",
	});
}

export default Component;
