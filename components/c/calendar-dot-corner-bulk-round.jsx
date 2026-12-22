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

.k1t2-qb-b {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 4h8a5 5 0 0 1 5 5v2.285a1 1 0 0 1-1.286.958a6.006 6.006 0 0 0-7.141 8.329A1 1 0 0 1 11.669 22H8a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5");
}

.rjzddpbal {
  d: path("M9 5a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0Zm8 0a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0ZM4 8h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2m10.315 8.443a4.001 4.001 0 0 1 7.37 3.114a4.001 4.001 0 0 1-7.37-3.114m1.842 2.335a2 2 0 1 0 3.686-1.556a2 2 0 0 0-3.686 1.556");
}
</style><g class="cuyn6tgcc"><path class="k1t2-qb-b"/><path class="rjzddpbal"/></g>`,
		"fallback": "coolicons:calendar-dot-corner-bulk-round",
	});
}

export default Component;
