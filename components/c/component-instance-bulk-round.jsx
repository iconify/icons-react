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

.j-d3f69yu {
  d: path("M21.707 10.293a2.414 2.414 0 0 1 0 3.414l-8 8a2.414 2.414 0 0 1-3.414 0l-8-8a2.414 2.414 0 0 1 0-3.414l8-8a2.414 2.414 0 0 1 3.414 0Zm-9.414-6.586a.414.414 0 0 0-.586 0l-8 8a.414.414 0 0 0 0 .586l8 8a.414.414 0 0 0 .586 0l8-8a.414.414 0 0 0 0-.586Z");
}

.xkb-j645f {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m17.707 6.293l4 4a2.414 2.414 0 0 1 0 3.414l-8 8a2.414 2.414 0 0 1-3.414 0l-8-8a2.414 2.414 0 0 1 0-3.414l8-8a2.414 2.414 0 0 1 3.414 0Z");
}
</style><g class="cuyn6tgcc"><path class="xkb-j645f"/><path class="j-d3f69yu"/></g>`,
		"fallback": "coolicons:component-instance-bulk-round",
	});
}

export default Component;
