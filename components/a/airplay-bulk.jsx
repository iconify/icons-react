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

.ptrlbmb1j {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 16H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-1a1 1 0 0 1-.707-.293L12 10.414l-5.293 5.293A1 1 0 0 1 6 16m9 5H9c-.898 0-1.928-.572-2.089-1.521a1.34 1.34 0 0 1 .382-1.186l3-3a2.414 2.414 0 0 1 3.414 0l3 3c.311.31.456.752.382 1.186C16.928 20.428 15.898 21 15 21");
}

.x73zy22dp {
  d: path("M5 16a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-1a1 1 0 0 1 0-2h1a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H5a.997.997 0 0 0-1 1v7a.997.997 0 0 0 1 1h1a1 1 0 0 1 0 2Zm4 5c-.898 0-1.928-.572-2.089-1.521a1.34 1.34 0 0 1 .382-1.186l3-3a2.414 2.414 0 0 1 3.414 0l3 3c.311.31.456.752.382 1.186C16.928 20.428 15.898 21 15 21Zm5.586-2l-2.293-2.293a.414.414 0 0 0-.586 0L9.414 19Z");
}
</style><g class="cuyn6tgcc"><path class="ptrlbmb1j"/><path class="x73zy22dp"/></g>`,
		"fallback": "coolicons:airplay-bulk",
	});
}

export default Component;
