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

.ggwpdqgqa {
  d: path("m13.325 16.176l.645 2.581a1 1 0 0 1-.076.69l-1 2a.998.998 0 0 1-1.788 0l-1-2a1 1 0 0 1-.076-.69l.645-2.581A5.01 5.01 0 0 0 7 21a1 1 0 0 1-2 0a6.9 6.9 0 0 1 .55-2.725a7 7 0 0 1 1.5-2.225A6.97 6.97 0 0 1 12 14c1.862 0 3.636.731 4.95 2.05a7 7 0 0 1 1.5 2.225c.365.862.553 1.789.55 2.725a1 1 0 0 1-2 0a5.01 5.01 0 0 0-3.675-4.824");
}

.r_885cq1y {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 7a5 5 0 1 1 10.001.001A5 5 0 0 1 7 7m11 15H6a1 1 0 0 1-1-1a6.9 6.9 0 0 1 .551-2.725A6.9 6.9 0 0 1 7.05 16.05A6.97 6.97 0 0 1 12 14c1.862 0 3.636.731 4.95 2.05a6.9 6.9 0 0 1 1.499 2.225c.366.862.554 1.789.551 2.725a1 1 0 0 1-1 1");
}
</style><g class="cuyn6tgcc"><path class="r_885cq1y"/><path class="ggwpdqgqa"/></g>`,
		"fallback": "coolicons:user-tie-bulk-round",
	});
}

export default Component;
