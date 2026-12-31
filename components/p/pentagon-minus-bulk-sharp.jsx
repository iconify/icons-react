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

.pb5q4mben {
  d: path("M9 12h6a1 1 0 0 1 0 2H9a1 1 0 0 1 0-2");
}

.tl-m3ln6q {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.614 2.211l9 7a1 1 0 0 1 .351 1.052l-3 11A1 1 0 0 1 18 22H6a1 1 0 0 1-.965-.737l-3-11a1 1 0 0 1 .351-1.052l9-7a1 1 0 0 1 1.228 0");
}
</style><g class="cuyn6tgcc"><path class="tl-m3ln6q"/><path class="pb5q4mben"/></g>`,
		"fallback": "coolicons:pentagon-minus-bulk-sharp",
	});
}

export default Component;
