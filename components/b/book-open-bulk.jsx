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

.xgqvbcq0o {
  d: path("m13 17.586l.293-.293C14.008 16.578 14.961 16 16 16h3a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-3a3 3 0 0 0-3 3ZM12 5.998A4.99 4.99 0 0 1 16 4h3a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-3c-.468 0-.98.395-1.293.707l-2 2a1 1 0 0 1-1.414 0l-2-2C8.98 18.395 8.468 18 8 18H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h3a4.99 4.99 0 0 1 4 1.998M11 9a3 3 0 0 0-3-3H5a.997.997 0 0 0-1 1v8a1 1 0 0 0 1 1h3c1.039 0 1.992.578 2.707 1.293l.293.293Z");
}

.zkddxqb6y {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9.293 18.707C8.98 18.395 8.468 18 8 18H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h3a4.99 4.99 0 0 1 4 1.998A4.99 4.99 0 0 1 16 4h3a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-3c-.468 0-.98.395-1.293.707l-2 2a1 1 0 0 1-1.414 0ZM11 15a1 1 0 0 0 2 0v-5a1 1 0 0 0-.133-.498l-.001-.002a1 1 0 0 0-1.731-.001l-.001.001A1 1 0 0 0 11 10Z");
}
</style><g class="cuyn6tgcc"><path class="zkddxqb6y"/><path class="xgqvbcq0o"/></g>`,
		"fallback": "coolicons:book-open-bulk",
	});
}

export default Component;
