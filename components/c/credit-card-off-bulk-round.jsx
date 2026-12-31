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

.o7ynl0b2p {
  d: path("M21.293 21.707L9.586 10H3a1 1 0 0 1 0-2h4.586L2.293 2.707a.999.999 0 1 1 1.414-1.414l19 19a.999.999 0 1 1-1.414 1.414M15.243 10l-2-2H21a1 1 0 0 1 0 2ZM11 14a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Z");
}

.uwipq8a_l {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20 14.757L9.243 4H17a5 5 0 0 1 5 5v6a5 5 0 0 1-.236 1.522ZM5.297 4.297l14.704 14.704c-.867.65-1.917 1-3.001.999H7a5 5 0 0 1-5-5V9a5.01 5.01 0 0 1 3.297-4.703");
}
</style><g class="cuyn6tgcc"><path class="uwipq8a_l"/><path class="o7ynl0b2p"/></g>`,
		"fallback": "coolicons:credit-card-off-bulk-round",
	});
}

export default Component;
