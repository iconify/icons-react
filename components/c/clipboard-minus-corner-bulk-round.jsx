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

.l4d0cjhql {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15 14a3 3 0 0 0-2.493 1.323a3.004 3.004 0 0 0 .993 4.282a1 1 0 0 1 .5.866V21a1 1 0 0 1-1 1H9a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v4a1 1 0 0 1-1 1Z");
}

.tu68bvb-o {
  d: path("M11 2h2a3 3 0 0 1 .001 6H11C9.343 8 8 6.658 8 5.002V5a3 3 0 0 1 3-3m10 14a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="l4d0cjhql"/><path class="tu68bvb-o"/></g>`,
		"fallback": "coolicons:clipboard-minus-corner-bulk-round",
	});
}

export default Component;
