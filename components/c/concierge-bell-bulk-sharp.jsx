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

.x37fptb8k {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21 15a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h.054a9 9 0 0 1 17.892 0Z");
}

.yaljoceri {
  d: path("M5.445 3.168a1 1 0 0 1 1.11 1.664a9.7 9.7 0 0 0-2.723 2.723a1 1 0 0 1-1.664-1.11a11.7 11.7 0 0 1 3.277-3.277M14 5h-1v3a1 1 0 0 1-2 0V5h-1a1 1 0 0 1 0-2h4a1 1 0 0 1 0 2m7.832 1.445a1 1 0 0 1-1.664 1.11a9.7 9.7 0 0 0-2.723-2.723a1 1 0 0 1 1.11-1.664a11.7 11.7 0 0 1 3.277 3.277M21 17H3a1 1 0 0 1 0-2h18a1 1 0 0 1 0 2");
}
</style><g class="cuyn6tgcc"><path class="x37fptb8k"/><path class="yaljoceri"/></g>`,
		"fallback": "coolicons:concierge-bell-bulk-sharp",
	});
}

export default Component;
