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

.f6k2e1bqm {
  d: path("M15.707 21.707a.999.999 0 1 1-1.414-1.414l6-6a.999.999 0 1 1 1.414 1.414ZM15.01 14a1 1 0 0 1 0 2H15a1 1 0 0 1 0-2Zm5.98 8a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2Z");
}

.rxli30bgd {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15 12a2.99 2.99 0 0 0-3 3v6a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5v-5.185c0-1.442.622-2.813 1.708-3.763l3.999-3.5a5 5 0 0 1 6.586.001l4 3.499a5 5 0 0 1 1.601 2.744A1 1 0 0 1 19.915 12Z");
}
</style><g class="cuyn6tgcc"><path class="rxli30bgd"/><path class="f6k2e1bqm"/></g>`,
		"fallback": "coolicons:house-percent-corner-bulk-round",
	});
}

export default Component;
