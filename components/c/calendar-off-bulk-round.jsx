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
		"content": `<style>.cn-spmb5d {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21 16.757L8.243 4H16a5 5 0 0 1 5 5ZM4.999 4.999l15.002 15.002A5 5 0 0 1 16 22H8a5 5 0 0 1-5-5V9c0-1.576.737-3.057 1.999-4.001");
}

.cuyn6tgcc {
  fill: currentColor;
}

.d3x4-f6_n {
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414L8.586 10H4a1 1 0 0 1 0-2h2.586L1.293 2.707a.999.999 0 1 1 1.414-1.414M17 3v2a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0m-2.757 7l-2-2H20a1 1 0 0 1 0 2Z");
}
</style><g class="cuyn6tgcc"><path class="cn-spmb5d"/><path class="d3x4-f6_n"/></g>`,
		"fallback": "coolicons:calendar-off-bulk-round",
	});
}

export default Component;
