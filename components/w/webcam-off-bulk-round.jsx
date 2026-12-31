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
		"content": `<style>.aog_sbciz {
  d: path("m4.707 1.293l18 18a.999.999 0 1 1-1.414 1.414l-7.261-7.261a4 4 0 0 1-5.478-5.478L3.293 2.707a.999.999 0 1 1 1.414-1.414M11 17a1 1 0 0 1 2 0v3h3a1 1 0 0 1 0 2H8a1 1 0 0 1 0-2h3Z");
}

.crla-ub-u {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10.445 4.202L8.876 2.633a8.002 8.002 0 0 1 10.491 10.491Zm-4.102.141l2.829 2.829a3.997 3.997 0 0 0 0 5.656a3.997 3.997 0 0 0 5.656 0l2.829 2.829A8 8 0 0 1 6.343 4.343");
}

.cuyn6tgcc {
  fill: currentColor;
}
</style><g class="cuyn6tgcc"><path class="crla-ub-u"/><path class="aog_sbciz"/></g>`,
		"fallback": "coolicons:webcam-off-bulk-round",
	});
}

export default Component;
