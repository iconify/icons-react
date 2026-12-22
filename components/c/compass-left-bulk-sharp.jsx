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

.pk_kuh08r {
  d: path("M13 5a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0Zm-1.333 7l2.933 2.2a1 1 0 0 1-1.2 1.6l-4-3a1 1 0 0 1 0-1.6l4-3a1 1 0 0 1 1.2 1.6ZM5 11a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm14 2a1 1 0 0 1 0-2h2a1 1 0 0 1 0 2Zm-8 6a1 1 0 0 1 2 0v2a1 1 0 0 1-2 0Z");
}

.riis51qtn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12");
}
</style><g class="cuyn6tgcc"><path class="riis51qtn"/><path class="pk_kuh08r"/></g>`,
		"fallback": "coolicons:compass-left-bulk-sharp",
	});
}

export default Component;
