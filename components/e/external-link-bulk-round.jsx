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

.guve3lbqn {
  d: path("M21 4v5a1 1 0 0 1-2 0V6.414l-5.293 5.293a.999.999 0 1 1-1.414-1.414L17.586 5H15a1 1 0 0 1 0-2h5a.997.997 0 0 1 1 1M9 6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-1a1 1 0 0 1 2 0v1a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 20H9a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5h1a1 1 0 0 1 0 2Z");
}

.xnbhrcbcx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10 4c.265 0 .52.105.707.293l9 9A1 1 0 0 1 20 14v1a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 20H9a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5Z");
}
</style><g class="cuyn6tgcc"><path class="xnbhrcbcx"/><path class="guve3lbqn"/></g>`,
		"fallback": "coolicons:external-link-bulk-round",
	});
}

export default Component;
