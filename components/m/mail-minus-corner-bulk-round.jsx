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

.fr9gffb6m {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M22 9v4a1 1 0 0 1-1 1h-6a2.996 2.996 0 0 0-3.005 2.999a2.96 2.96 0 0 0 .401 1.502A1 1 0 0 1 11.529 20H7a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5");
}

.ohrlmgbig {
  d: path("m4.424 6.01l3.283 3.283C8.261 9.847 9.248 10 10 10h4c.75 0 1.738-.152 2.293-.707l3.283-3.283a.999.999 0 1 1 1.414 1.414l-3.283 3.283C16.749 11.665 15.316 12 14 12h-4c-1.318 0-2.749-.335-3.707-1.293L3.01 7.424A.999.999 0 1 1 4.424 6.01M21 16a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="fr9gffb6m"/><path class="ohrlmgbig"/></g>`,
		"fallback": "coolicons:mail-minus-corner-bulk-round",
	});
}

export default Component;
