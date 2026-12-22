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

.mzmw8cbjx {
  d: path("M19 10h-6a1 1 0 0 1-1-1V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-2h2.586L14 5.414Zm-2.532 6H12a1 1 0 0 1 0 2h-.532a1.828 1.828 0 0 0 2.825.293a.999.999 0 1 1 1.414 1.414A3.82 3.82 0 0 1 13 18.829A3.83 3.83 0 0 1 9.303 16H9a1 1 0 0 1 0-2h.303a3.832 3.832 0 0 1 6.404-1.707a.999.999 0 1 1-1.414 1.414a1.83 1.83 0 0 0-2.825.293");
}

.y7hl_mbmd {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm0 7h5l-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="y7hl_mbmd"/><path class="mzmw8cbjx"/></g>`,
		"fallback": "coolicons:file-currency-euro-bulk-sharp",
	});
}

export default Component;
