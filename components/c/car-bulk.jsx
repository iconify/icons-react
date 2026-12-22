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

.goqfmpblz {
  d: path("M21 9a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2h.382l2.171-4.342A3 3 0 0 1 8.236 3h7.528a3 3 0 0 1 2.683 1.658L20.618 9Zm-2.618 0l-1.724-3.447A1 1 0 0 0 15.764 5H8.236a1 1 0 0 0-.894.553L5.618 9ZM8 13h.01a1 1 0 0 1 0 2H8a1 1 0 0 1 0-2m8 0h.01a1 1 0 0 1 0 2H16a1 1 0 0 1 0-2");
}

.wgeeqjbdh {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 19v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-1.171A3 3 0 0 1 3 16v-5.528a3 3 0 0 1 .317-1.342l2.236-4.472A3 3 0 0 1 8.236 3h7.528a3 3 0 0 1 2.683 1.658l2.236 4.472c.21.417.318.876.317 1.342V16c0 1.27-.803 2.405-2 2.829V20a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-1Zm9.382-10l-1.724-3.447A1 1 0 0 0 15.764 5H8.236a1 1 0 0 0-.894.553L5.618 9Z");
}
</style><g class="cuyn6tgcc"><path class="wgeeqjbdh"/><path class="goqfmpblz"/></g>`,
		"fallback": "coolicons:car-bulk",
	});
}

export default Component;
