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
		"content": `<style>.asen9rrlo {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15 12a2.99 2.99 0 0 0-3 3v6a1 1 0 0 1-1 1H6a3 3 0 0 1-3-3v-8.092c0-.865.374-1.689 1.024-2.258l6-5.251a3.004 3.004 0 0 1 3.951 0l6.001 5.25A3 3 0 0 1 21 10.908V11a1 1 0 0 1-1 1Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.f6k2e1bqm {
  d: path("M15.707 21.707a.999.999 0 1 1-1.414-1.414l6-6a.999.999 0 1 1 1.414 1.414ZM15.01 14a1 1 0 0 1 0 2H15a1 1 0 0 1 0-2Zm5.98 8a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2Z");
}
</style><g class="cuyn6tgcc"><path class="asen9rrlo"/><path class="f6k2e1bqm"/></g>`,
		"fallback": "coolicons:house-percent-corner-bulk",
	});
}

export default Component;
