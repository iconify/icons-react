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

.ipg7p5b3l {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 4h10a5 5 0 0 1 5 5c0 .531-.21 1.039-.586 1.414A2 2 0 0 1 20 11h-2a3 3 0 0 0-2.125.875l-4 4A3 3 0 0 0 11 18v1a1 1 0 0 1-1 1H7a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5");
}

.w1_s_q09n {
  d: path("M21 8a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm-7.707 9.293L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1v-3c0-.265.105-.52.293-.707M7 14h4a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="ipg7p5b3l"/><path class="w1_s_q09n"/></g>`,
		"fallback": "coolicons:credit-card-edit-corner-bulk-round",
	});
}

export default Component;
