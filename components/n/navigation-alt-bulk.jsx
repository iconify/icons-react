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

.joyj_jben {
  d: path("M18.316 18.786A1.83 1.83 0 0 1 15.764 21l-3.317-1.658a1 1 0 0 0-.894 0L8.236 21a1.83 1.83 0 0 1-2.552-2.214l4.735-14.205a1.667 1.667 0 0 1 3.162 0ZM12 6.162L7.712 19.026l2.946-1.473a3 3 0 0 1 2.684 0l2.946 1.473Z");
}

.mvoa9-m4x {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m15.949 11.684l2.367 7.102A1.83 1.83 0 0 1 15.764 21l-3.317-1.658a1 1 0 0 0-.894 0L8.236 21a1.83 1.83 0 0 1-2.552-2.214l4.735-14.205a1.667 1.667 0 0 1 3.162 0Z");
}
</style><g class="cuyn6tgcc"><path class="mvoa9-m4x"/><path class="joyj_jben"/></g>`,
		"fallback": "coolicons:navigation-alt-bulk",
	});
}

export default Component;
