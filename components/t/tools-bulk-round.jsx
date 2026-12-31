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

.mcv_9v5tm {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7.707 18.707a3.121 3.121 0 1 1-4.414-4.414l5.59-5.59a5.73 5.73 0 0 1 .48-3.772A5.73 5.73 0 0 1 14.5 1.757c.617 0 1.231.098 1.816.294a1 1 0 0 1 .391 1.656L15.414 5L17 6.586l1.293-1.293a1 1 0 0 1 1.656.391c.196.585.294 1.199.294 1.816a5.73 5.73 0 0 1-3.174 5.137a5.73 5.73 0 0 1-3.772.48Z");
}

.oksrm100x {
  d: path("M2.293 3.707a.999.999 0 1 1 1.414-1.414l3 3a.999.999 0 1 1-1.414 1.414Zm12 13.586l3-3a1 1 0 0 1 1.414 0l2 2a3.121 3.121 0 1 1-4.414 4.414l-2-2a1 1 0 0 1 0-1.414");
}
</style><g class="cuyn6tgcc"><path class="mcv_9v5tm"/><path class="oksrm100x"/></g>`,
		"fallback": "coolicons:tools-bulk-round",
	});
}

export default Component;
