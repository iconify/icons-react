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

.g84vqppsq {
  d: path("M17 7v2a1 1 0 0 1-2 0V7a3 3 0 1 0-6 0v2a1 1 0 0 1-2 0V7a5 5 0 0 1 10 0m4.321 12.907l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}

.mduduw5wk {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 8h16a1 1 0 0 1 1 1v2.465a1 1 0 0 1-1.293.956a5.833 5.833 0 0 0-6.95 8.14a.998.998 0 0 1-.898 1.439H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1");
}
</style><g class="cuyn6tgcc"><path class="mduduw5wk"/><path class="g84vqppsq"/></g>`,
		"fallback": "coolicons:lock-search-corner-bulk-sharp",
	});
}

export default Component;
