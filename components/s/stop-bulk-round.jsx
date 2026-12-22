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
		"content": `<style>.cnejbmcsx {
  d: path("M9 4h6a5 5 0 0 1 5 5v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 20H9a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5M6 15a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3H9a3 3 0 0 0-3 3Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.yo0c7gboq {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 9a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 20H9a5 5 0 0 1-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="yo0c7gboq"/><path class="cnejbmcsx"/></g>`,
		"fallback": "coolicons:stop-bulk-round",
	});
}

export default Component;
