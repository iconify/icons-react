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

.r9f7zdbzs {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 3h14a2 2 0 0 1 2 2v.172a3 3 0 0 1-.879 2.121l-4.828 4.828a1 1 0 0 0-.293.707v3.936a3 3 0 0 1-1.658 2.683L12.236 20A2.234 2.234 0 0 1 9 18v-5.172a1 1 0 0 0-.293-.707L3.879 7.293A3 3 0 0 1 3 5.172V5a2 2 0 0 1 2-2");
}

.ymscslbbd {
  d: path("M19 3a2 2 0 0 1 2 2v.172a3 3 0 0 1-.879 2.121l-4.828 4.828a1 1 0 0 0-.293.707v3.936a3 3 0 0 1-1.658 2.683L12.236 20A2.234 2.234 0 0 1 9 18v-5.172a1 1 0 0 0-.293-.707L3.879 7.293A3 3 0 0 1 3 5.172V5a2 2 0 0 1 2-2ZM5 5v.172a1 1 0 0 0 .293.707l4.828 4.828A3 3 0 0 1 11 12.828V18a.235.235 0 0 0 .342.211l1.105-.553a1 1 0 0 0 .553-.894v-3.936a3 3 0 0 1 .879-2.121l4.828-4.828A1 1 0 0 0 19 5.172V5Z");
}
</style><g class="cuyn6tgcc"><path class="r9f7zdbzs"/><path class="ymscslbbd"/></g>`,
		"fallback": "coolicons:filter-bulk-round",
	});
}

export default Component;
