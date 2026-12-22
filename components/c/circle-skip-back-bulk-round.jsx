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
		"content": `<style>.cq_qji2zr {
  d: path("M12.42 9.113A2.5 2.5 0 0 1 17 10.5v3a2.5 2.5 0 0 1-4.58 1.387l-1-1.5a2.5 2.5 0 0 1 0-2.774ZM9 9v6a1 1 0 0 1-2 0V9a1 1 0 0 1 2 0m5.084 1.223l-1 1.5a.5.5 0 0 0 0 .554l1 1.5A.499.499 0 0 0 15 13.5v-3a.499.499 0 0 0-.916-.277");
}

.cuyn6tgcc {
  fill: currentColor;
}

.riis51qtn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12");
}
</style><g class="cuyn6tgcc"><path class="riis51qtn"/><path class="cq_qji2zr"/></g>`,
		"fallback": "coolicons:circle-skip-back-bulk-round",
	});
}

export default Component;
