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
		"content": `<style>.b_hpqvbei {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3.196 21.981a1 1 0 0 1-1.177-1.177l.935-4.673a9.945 9.945 0 1 1 18.986-3.82a1.001 1.001 0 0 1-1.734.648a3.006 3.006 0 0 0-5.134 1.364a1 1 0 0 1-.749.749a2.96 2.96 0 0 0-1.413.769a3 3 0 0 0 .049 4.365a1 1 0 0 1-.648 1.734a10 10 0 0 1-4.441-.894Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.dwmi9cfoi {
  d: path("M19 17h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0Z");
}
</style><g class="cuyn6tgcc"><path class="b_hpqvbei"/><path class="dwmi9cfoi"/></g>`,
		"fallback": "coolicons:chat-circle-plus-corner-bulk-round",
	});
}

export default Component;
