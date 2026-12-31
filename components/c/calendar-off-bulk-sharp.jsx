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

.d3x4-f6_n {
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414L8.586 10H4a1 1 0 0 1 0-2h2.586L1.293 2.707a.999.999 0 1 1 1.414-1.414M17 3v2a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0m-2.757 7l-2-2H20a1 1 0 0 1 0 2Z");
}

.ofa6nabhw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m4 4l17 17a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1m17 12.757L8.243 4H20a1 1 0 0 1 1 1Z");
}
</style><g class="cuyn6tgcc"><path class="ofa6nabhw"/><path class="d3x4-f6_n"/></g>`,
		"fallback": "coolicons:calendar-off-bulk-sharp",
	});
}

export default Component;
