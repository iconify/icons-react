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

.d24likrxp {
  d: path("M9 21a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0Zm7.293-11.707l2-2a1 1 0 0 1 1.414 0l2 2a.999.999 0 1 1-1.414 1.414L19 9.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414m1.414 4L19 14.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-2 2a1 1 0 0 1-1.414 0l-2-2a.999.999 0 1 1 1.414-1.414");
}

.sv6wnkb1k {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1");
}
</style><g class="cuyn6tgcc"><path class="sv6wnkb1k"/><path class="d24likrxp"/></g>`,
		"fallback": "coolicons:elevator-bulk-sharp",
	});
}

export default Component;
