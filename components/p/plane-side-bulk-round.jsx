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

.h6yqk-u-u {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5.802 15a2 2 0 0 1-1.952-1.566L2.241 6.193A1.8 1.8 0 0 1 4 4h.434c.702 0 1.353.369 1.715.971L8.566 9H19a3 3 0 1 1 0 6h-3.586L11 19.414A2 2 0 0 1 9.586 20H9a1.678 1.678 0 0 1-1.557-2.3l1.08-2.7Z");
}

.ltarg6b9t {
  d: path("M8.566 9H19a3 3 0 1 1 0 6h-3.586L11 19.414A2 2 0 0 1 9.586 20H9a1.678 1.678 0 0 1-1.557-2.3l1.08-2.7H5.802a2 2 0 0 1-1.952-1.566L2.241 6.193A1.8 1.8 0 0 1 4 4h.434c.702 0 1.353.369 1.715.971Zm-1.423 1.514L4.434 6h-.187l1.555 7H10a1 1 0 0 1 .928 1.371L9.477 18h.109l4.707-4.707A1 1 0 0 1 15 13h4a1 1 0 0 0 0-2H8a1 1 0 0 1-.857-.486");
}
</style><g class="cuyn6tgcc"><path class="h6yqk-u-u"/><path class="ltarg6b9t"/></g>`,
		"fallback": "coolicons:plane-side-bulk-round",
	});
}

export default Component;
