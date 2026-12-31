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

.eqnz4wbvn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z");
}

.wq4fn8y7s {
  d: path("M7 3a1 1 0 0 1 2 0v2a1 1 0 0 1-2 0Zm8 0a1 1 0 0 1 2 0v2a1 1 0 0 1-2 0Zm5 5a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2ZM8 17c0-.265.105-.52.293-.707L11.586 13a2 2 0 0 1 2.828 0l.586.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 11 20H9a1 1 0 0 1-1-1Z");
}
</style><g class="cuyn6tgcc"><path class="eqnz4wbvn"/><path class="wq4fn8y7s"/></g>`,
		"fallback": "coolicons:calendar-edit-bulk",
	});
}

export default Component;
