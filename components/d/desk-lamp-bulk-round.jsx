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

.hgt_865dw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m9.293 6.293l2.521-2.521a2 2 0 0 1 2.202-.424l4.54 1.945a2.356 2.356 0 0 1 .737 3.828l-4.172 4.172a2.353 2.353 0 0 1-3.828-.737L9.081 7.394a1 1 0 0 1 .212-1.101");
}

.ps24-wo7s {
  d: path("M13 20a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2h2.557l-2.085-5.56a2.99 2.99 0 0 1 .504-2.974h.001L9.232 6.36a1 1 0 1 1 1.536 1.28l-4.255 5.106l-.005.006l-.001.002a1 1 0 0 0-.162.984L8.693 20Z");
}
</style><g class="cuyn6tgcc"><path class="hgt_865dw"/><path class="ps24-wo7s"/></g>`,
		"fallback": "coolicons:desk-lamp-bulk-round",
	});
}

export default Component;
