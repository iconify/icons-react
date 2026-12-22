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

.n81psbnfu {
  d: path("M19 10h-4a3 3 0 0 1-3-3V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-3a.997.997 0 0 0 1 1h1.586L14 5.414Zm-2.532 7H12a1 1 0 0 1 0 2h-.532a1.828 1.828 0 0 0 2.825.293a.999.999 0 1 1 1.414 1.414A3.82 3.82 0 0 1 13 18.829A3.83 3.83 0 0 1 9.303 16H9a1 1 0 0 1 0-2h.303a3.832 3.832 0 0 1 6.404-1.707a.999.999 0 1 1-1.414 1.414a1.83 1.83 0 0 0-2.825.293");
}

.vqyt1wbnn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.707 8.293A1 1 0 0 1 20 9v8a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 22H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM13 7a2 2 0 0 0 2 2h3l-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="vqyt1wbnn"/><path class="n81psbnfu"/></g>`,
		"fallback": "coolicons:file-currency-euro-bulk-round",
	});
}

export default Component;
