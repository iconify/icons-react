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

.eo4rv56sd {
  d: path("M5 2a1 1 0 0 1 .936.649l5.007 13.352a3 3 0 0 1 2.355 1.069l6.714-2.518a1 1 0 1 1 .702 1.873l-6.715 2.518a3 3 0 0 1-5.671 1.421a3 3 0 0 1 .742-3.662L4.307 4H3a1 1 0 0 1 0-2Zm5.596 16.082a1.002 1.002 0 1 0 1.36.616a1 1 0 0 1-.038-.102a1.004 1.004 0 0 0-1.22-.552a1 1 0 0 1-.102.038");
}

.ku-mysbxr {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.404 14.201l-2.808-7.49a1 1 0 0 1 .585-1.288l7.49-2.809a1 1 0 0 1 1.288.585l2.809 7.491a1 1 0 0 1-.585 1.288l-7.491 2.809a1 1 0 0 1-1.288-.586");
}
</style><g class="cuyn6tgcc"><path class="ku-mysbxr"/><path class="eo4rv56sd"/></g>`,
		"fallback": "coolicons:hand-truck-bulk-sharp",
	});
}

export default Component;
