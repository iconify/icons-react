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

.riis51qtn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12");
}

.tyn-_lb-p {
  d: path("M13 5a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0Zm-2.804 9.981a1 1 0 0 1-1.177-1.177l1-5a1.001 1.001 0 0 1 1.962.392l-.706 3.529l3.529-.706a1.001 1.001 0 0 1 .392 1.962ZM5 11a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm14 2a1 1 0 0 1 0-2h2a1 1 0 0 1 0 2Zm-8 6a1 1 0 0 1 2 0v2a1 1 0 0 1-2 0Z");
}
</style><g class="cuyn6tgcc"><path class="riis51qtn"/><path class="tyn-_lb-p"/></g>`,
		"fallback": "coolicons:compass-down-left-bulk-round",
	});
}

export default Component;
