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

.fzff6kbls {
  d: path("M9 5a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0Zm8 0a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0ZM4 8h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2m15 10a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0Zm-.99 2a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Z");
}

.q68qh06wl {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 4h8a5 5 0 0 1 5 5v2.529a1.002 1.002 0 0 1-1.5.866A3 3 0 0 0 18 12c-.797 0-1.562.317-2.124.882A2.98 2.98 0 0 0 15 15v6a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5");
}
</style><g class="cuyn6tgcc"><path class="q68qh06wl"/><path class="fzff6kbls"/></g>`,
		"fallback": "coolicons:calendar-warning-corner-bulk-round",
	});
}

export default Component;
