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

.p45qy4bhu {
  d: path("M3.614 2a3 3 0 0 1 2.809 1.947l4.52 12.054a3 3 0 0 1 2.355 1.069l6.714-2.518a1 1 0 1 1 .702 1.873l-6.715 2.518a3 3 0 0 1-5.671 1.421a3 3 0 0 1 .742-3.662L4.55 4.649A1 1 0 0 0 3.614 4H3a1 1 0 0 1 0-2Zm6.982 16.082a1.002 1.002 0 1 0 1.36.616a1 1 0 0 1-.038-.102a1.004 1.004 0 0 0-1.22-.552a1 1 0 0 1-.102.038");
}

.u9jxb17oo {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15.565 14.084a3 3 0 0 1-3.863-1.755l-1.404-3.746a3 3 0 0 1 .078-2.294a3 3 0 0 1 1.677-1.568l3.746-1.405a3 3 0 0 1 3.862 1.756l1.405 3.745a3 3 0 0 1-1.756 3.863Z");
}
</style><g class="cuyn6tgcc"><path class="u9jxb17oo"/><path class="p45qy4bhu"/></g>`,
		"fallback": "coolicons:hand-truck-bulk-round",
	});
}

export default Component;
