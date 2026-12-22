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
		"content": `<style>.bxi41_kmb {
  d: path("M9 3v2a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0m8 0v2a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0m3 5a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2Zm1 8.764A3 3 0 0 1 19 22h-2a3 3 0 0 1-2-5.236V16a3 3 0 1 1 6 0ZM19 16a1 1 0 0 0-2 0Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.sehe_vbgg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 4h8a5 5 0 0 1 5 5c0 .531-.21 1.039-.586 1.414A2 2 0 0 1 19 11h-1a4.97 4.97 0 0 0-4.346 2.515a5 5 0 0 0-.656 2.209a1 1 0 0 1-.165.495a5.02 5.02 0 0 0-.553 4.448A1 1 0 0 1 11.337 22H8a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5");
}
</style><g class="cuyn6tgcc"><path class="sehe_vbgg"/><path class="bxi41_kmb"/></g>`,
		"fallback": "coolicons:calendar-lock-corner-bulk-round",
	});
}

export default Component;
