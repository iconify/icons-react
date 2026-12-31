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

.h70-c6_2x {
  d: path("M12 9h9a1 1 0 0 1 0 2h-3.056c-.626 5.328-6.262 5.328-6.888 0H3a1 1 0 0 1 0-2Zm1.075 2c.107.659.388 1.53 1.001 1.878c.13.074.274.119.424.119s.294-.045.424-.119c.613-.348.894-1.219 1.001-1.878Z");
}

.t4c8vxbjv {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m2.553 9.106l12-6A1 1 0 0 1 15 3a6.9 6.9 0 0 1 2.725.551A6.99 6.99 0 0 1 22 10v8a3 3 0 0 1-3 3h-7a1 1 0 0 1-1-1a2 2 0 1 0-4 0a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3v-8c0-.379.214-.725.553-.894");
}
</style><g class="cuyn6tgcc"><path class="t4c8vxbjv"/><path class="h70-c6_2x"/></g>`,
		"fallback": "coolicons:cheese-bulk-round",
	});
}

export default Component;
