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

.x6v_q5e5u {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m20.351 6.936l-7.649 2.869a2 2 0 0 1-1.404 0L3.649 6.936a1 1 0 0 1 0-1.872l7.649-2.869a2 2 0 0 1 1.404 0l7.649 2.869a1 1 0 0 1 0 1.872");
}

.zr4xd_bgf {
  d: path("M21 9a1 1 0 0 1-2 0V6a1 1 0 0 1 2 0ZM7 12v5a1 1 0 0 1-2 0v-5a1 1 0 0 1 2 0m4 0v5a1 1 0 0 1-2 0v-5a1 1 0 0 1 2 0m4 0v5a1 1 0 0 1-2 0v-5a1 1 0 0 1 2 0m4 0v5a1 1 0 0 1-2 0v-5a1 1 0 0 1 2 0M3 22a1 1 0 0 1 0-2h18a1 1 0 0 1 0 2Z");
}
</style><g class="cuyn6tgcc"><path class="x6v_q5e5u"/><path class="zr4xd_bgf"/></g>`,
		"fallback": "coolicons:university-bulk",
	});
}

export default Component;
