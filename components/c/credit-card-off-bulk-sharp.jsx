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

.j307ou0sn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m5 4l16 16H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm17 12.757L9.243 4H21a1 1 0 0 1 1 1Z");
}

.o7ynl0b2p {
  d: path("M21.293 21.707L9.586 10H3a1 1 0 0 1 0-2h4.586L2.293 2.707a.999.999 0 1 1 1.414-1.414l19 19a.999.999 0 1 1-1.414 1.414M15.243 10l-2-2H21a1 1 0 0 1 0 2ZM11 14a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="j307ou0sn"/><path class="o7ynl0b2p"/></g>`,
		"fallback": "coolicons:credit-card-off-bulk-sharp",
	});
}

export default Component;
