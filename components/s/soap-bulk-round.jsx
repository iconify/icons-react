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

.i51809-ts {
  d: path("M16.2 8h-.003a3 3 0 1 1 0-6a3 3 0 0 1 .003 6m4.79-4a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2ZM15.2 5v.002a1 1 0 0 0 2-.002v-.001a1 1 0 0 0-1-.999h-.001a1 1 0 0 0-.999.994Zm3.532 3.38h.002a2.851 2.851 0 1 1 .837 5.64a2.851 2.851 0 0 1-.839-5.64m-7.462 2.539l1.529 3.058a2.8 2.8 0 0 1-5.009 2.504l-1.529-3.058a2.8 2.8 0 0 1 5.009-2.504M20 11.2v-.002a.85.85 0 0 0-.85-.848h-.001a.85.85 0 1 0 .851.85m-8.989 3.671L9.48 11.813a.79.79 0 0 0-1.059-.354a.797.797 0 0 0-.372 1.07l1.531 3.058a.79.79 0 0 0 1.059.354a.797.797 0 0 0 .372-1.07");
}

.ot4ss6btr {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m14.718 11.106l1.565 3.131a4 4 0 0 1-1.789 5.366l-3.22 1.61a3.995 3.995 0 0 1-5.366-1.789l-3.131-6.261a4 4 0 0 1 1.789-5.366l3.22-1.61a3.995 3.995 0 0 1 5.366 1.789Z");
}
</style><g class="cuyn6tgcc"><path class="ot4ss6btr"/><path class="i51809-ts"/></g>`,
		"fallback": "coolicons:soap-bulk-round",
	});
}

export default Component;
