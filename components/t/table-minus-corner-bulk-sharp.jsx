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
		"content": `<style>.bqs9iyb9r {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 3h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-5a3 3 0 0 0-2.604 1.499a1 1 0 0 1-.396.384V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1");
}

.cuyn6tgcc {
  fill: currentColor;
}

.s7p82rb6r {
  d: path("M13 8h7a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2h7V4a1 1 0 0 1 2 0Zm-1.874 6a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2ZM21 16a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="bqs9iyb9r"/><path class="s7p82rb6r"/></g>`,
		"fallback": "coolicons:table-minus-corner-bulk-sharp",
	});
}

export default Component;
