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

.w9vh84whn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 16v-2a1 1 0 0 1 1-1c.394.001.785-.077 1.149-.229c.365-.151.696-.372.974-.652a1 1 0 0 1 1.001-.25a3 3 0 0 0 2.997-.748l3-3c.268-.267.483-.582.632-.93c.151-.346.234-.719.245-1.096a1 1 0 0 1 1.249-.937A5 5 0 0 1 20 9.999V16a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5");
}

.zsjnnlb6y {
  d: path("M8.293 8.293L9.586 7H9c-.801 0-1.558.31-2.121.879A2.98 2.98 0 0 0 6 10a.997.997 0 0 1-1 1a1 1 0 0 1-1-1a5 5 0 0 1 1.464-3.536A4.98 4.98 0 0 1 9 5h.586L8.293 3.707a.999.999 0 1 1 1.414-1.414l3 3a1 1 0 0 1 0 1.414l-3 3a.999.999 0 1 1-1.414-1.414");
}
</style><g class="cuyn6tgcc"><path class="w9vh84whn"/><path class="zsjnnlb6y"/></g>`,
		"fallback": "coolicons:rotate-right-bulk-round",
	});
}

export default Component;
