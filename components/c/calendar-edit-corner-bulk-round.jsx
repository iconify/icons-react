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
		"content": `<style>.cqwql1iyh {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 4h8a5 5 0 0 1 5 5c0 .531-.21 1.039-.586 1.414A2 2 0 0 1 19 11h-1a3 3 0 0 0-2.125.876l-4 3.999A3 3 0 0 0 11 18v3a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5");
}

.cuyn6tgcc {
  fill: currentColor;
}

.xq6260bht {
  d: path("M9 3v2a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0m8 0v2a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0m3 5a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2Zm-6.707 9.293L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1v-3c0-.265.105-.52.293-.707");
}
</style><g class="cuyn6tgcc"><path class="cqwql1iyh"/><path class="xq6260bht"/></g>`,
		"fallback": "coolicons:calendar-edit-corner-bulk-round",
	});
}

export default Component;
