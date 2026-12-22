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

.ih_51cbzi {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 3a5 5 0 0 1 5 5v10c0 .285-.076.563-.225.806c-.624 1.009-2.073.939-3.064.629a4.9 4.9 0 0 1-1.266-.603L12 17.202l-2.445 1.63a4.9 4.9 0 0 1-1.266.603c-.991.31-2.44.38-3.064-.629A1.54 1.54 0 0 1 5 18V8a5 5 0 0 1 5-5Z");
}

.vw8icib6c {
  d: path("M19 8v10c0 .285-.076.563-.225.806c-.624 1.009-2.073.939-3.064.629a4.9 4.9 0 0 1-1.266-.603L12 17.202l-2.445 1.63a4.9 4.9 0 0 1-1.266.603c-.991.31-2.44.38-3.064-.629A1.54 1.54 0 0 1 5 18V8a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5m-7-3h-2a3 3 0 0 0-3 3v9.641c.495.006 1.039-.202 1.445-.473l3-2a1 1 0 0 1 1.11 0l3 2c.406.271.95.479 1.445.473V8a3 3 0 0 0-3-3Z");
}
</style><g class="cuyn6tgcc"><path class="ih_51cbzi"/><path class="vw8icib6c"/></g>`,
		"fallback": "coolicons:bookmark-bulk-round",
	});
}

export default Component;
