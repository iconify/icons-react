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

.eth3dliom {
  d: path("M15 6v15a1 1 0 0 1-1 1H3a1 1 0 0 1 0-2h10V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v15h2a1 1 0 0 1 0 2h-3a1 1 0 0 1-1-1V6Zm-5 5h.01a1 1 0 0 1 0 2H10a1 1 0 0 1 0-2");
}

.gb3lxm1fy {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m5.757 4.03l8-2A.998.998 0 0 1 15 3v18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 .757-.97");
}
</style><g class="cuyn6tgcc"><path class="gb3lxm1fy"/><path class="eth3dliom"/></g>`,
		"fallback": "coolicons:door-open-bulk-sharp",
	});
}

export default Component;
