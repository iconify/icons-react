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

.d1faepbrc {
  d: path("M3 8h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m18 8.764A3 3 0 0 1 19 22h-2a3 3 0 0 1-2-5.236V16a3 3 0 1 1 6 0ZM7 14h4a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m12 2a1 1 0 0 0-2 0Z");
}

.qpw0apszx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 4h10a5 5 0 0 1 5 5c0 .531-.21 1.039-.586 1.414A2 2 0 0 1 20 11h-2a4.996 4.996 0 0 0-5.002 4.724a1 1 0 0 1-.165.496A5 5 0 0 0 12 19a1 1 0 0 1-1 1H7a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5");
}
</style><g class="cuyn6tgcc"><path class="qpw0apszx"/><path class="d1faepbrc"/></g>`,
		"fallback": "coolicons:credit-card-lock-corner-bulk-round",
	});
}

export default Component;
