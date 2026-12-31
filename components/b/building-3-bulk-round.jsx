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

.r6ydckbug {
  d: path("M3 19h1v-4.078a5 5 0 0 1 1.876-3.904l1-.8a5 5 0 0 1 6.248 0l1 .8A5 5 0 0 1 16 14.922V19h5a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m11 0v-4.078c0-.911-.414-1.773-1.126-2.342l-1-.8a3 3 0 0 0-3.748 0l-1 .8A3 3 0 0 0 6 14.922V19Z");
}

.u_8fa3j-i {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 21H7a1 1 0 0 1-1-1V8a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v12a1 1 0 0 1-1 1");
}
</style><g class="cuyn6tgcc"><path class="u_8fa3j-i"/><path class="r6ydckbug"/></g>`,
		"fallback": "coolicons:building-3-bulk-round",
	});
}

export default Component;
