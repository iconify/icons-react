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

.ib0p0hbcr {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 14a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v3a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 22H8a5 5 0 0 1-5-5Z");
}

.l6gcwdiqf {
  d: path("M13 5.414V13a1 1 0 0 1-2 0V5.414L9.707 6.707a.999.999 0 1 1-1.414-1.414l3-3a1 1 0 0 1 1.414 0l3 3a.999.999 0 1 1-1.414 1.414ZM5 14v3a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-3a3 3 0 0 0-3-3a1 1 0 0 1 0-2a5 5 0 0 1 3.536 1.464A4.98 4.98 0 0 1 21 14v3a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 22H8a5 5 0 0 1-5-5v-3c0-1.33.522-2.597 1.464-3.536A5 5 0 0 1 8 9a1 1 0 0 1 0 2a3 3 0 0 0-3 3");
}
</style><g class="cuyn6tgcc"><path class="ib0p0hbcr"/><path class="l6gcwdiqf"/></g>`,
		"fallback": "coolicons:share-bulk-round",
	});
}

export default Component;
