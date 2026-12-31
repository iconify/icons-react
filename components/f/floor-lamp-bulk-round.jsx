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
		"content": `<style>.a9lah4brk {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M16 11H8a2.32 2.32 0 0 1-2.131-3.232l1.692-3.95A3 3 0 0 1 10.319 2h3.362c1.2 0 2.285.715 2.758 1.818l1.692 3.95A2.32 2.32 0 0 1 16 11");
}

.cuyn6tgcc {
  fill: currentColor;
}

.h77stqb5o {
  d: path("M8 20h3V10a1 1 0 0 1 2 0v10h3a1 1 0 0 1 0 2H8a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="a9lah4brk"/><path class="h77stqb5o"/></g>`,
		"fallback": "coolicons:floor-lamp-bulk-round",
	});
}

export default Component;
