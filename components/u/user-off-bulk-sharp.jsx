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
		"content": `<style>.b_iuolbjq {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8.106 3.863a5 5 0 1 1 7.031 7.031ZM7 7l5 5a5 5 0 0 1-5-5m7.435 7.435l4.13 4.13c.29.779.437 1.604.435 2.435a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1a7 7 0 0 1 3.004-5.747a7 7 0 0 1 6.431-.818");
}

.cuyn6tgcc {
  fill: currentColor;
}

.p2g89jbpr {
  d: path("M22.707 21.293a.999.999 0 1 1-1.414 1.414l-2.319-2.319Q19 20.694 19 21a1 1 0 0 1-2 0a5 5 0 0 0-10 0a1 1 0 0 1-2 0a6.9 6.9 0 0 1 .551-2.725A6.9 6.9 0 0 1 7.05 16.05a6.96 6.96 0 0 1 5.562-2.024L1.293 2.707a.999.999 0 1 1 1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="b_iuolbjq"/><path class="p2g89jbpr"/></g>`,
		"fallback": "coolicons:user-off-bulk-sharp",
	});
}

export default Component;
