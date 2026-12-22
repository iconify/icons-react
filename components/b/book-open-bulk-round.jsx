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

.h0vh9ebea {
  d: path("m13 17.586l.293-.293C14.252 16.335 15.683 16 17 16h1a2 2 0 0 0 2-2V9a3 3 0 0 0-3-3h-1a3 3 0 0 0-3 3ZM12 5.998A4.99 4.99 0 0 1 16 4h1a5 5 0 0 1 5 5v5a4 4 0 0 1-4 4h-1c-.749 0-1.737.152-2.293.707l-2 2a1 1 0 0 1-1.414 0l-2-2C8.737 18.152 7.749 18 7 18H6a4 4 0 0 1-4-4V9a5 5 0 0 1 5-5h1a4.99 4.99 0 0 1 4 1.998M11 9a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v5a2 2 0 0 0 2 2h1c1.317 0 2.748.335 3.707 1.293l.293.293Z");
}

.ovuhgdbbj {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9.293 18.707C8.737 18.152 7.749 18 7 18H6a4 4 0 0 1-4-4V9a5 5 0 0 1 5-5h1a4.99 4.99 0 0 1 4 1.998A4.99 4.99 0 0 1 16 4h1a5 5 0 0 1 5 5v5a4 4 0 0 1-4 4h-1c-.749 0-1.737.152-2.293.707l-2 2a1 1 0 0 1-1.414 0ZM11 15a1 1 0 0 0 2 0v-5a1 1 0 0 0-.133-.498l-.001-.002a1 1 0 0 0-1.731-.001l-.001.001A1 1 0 0 0 11 10Z");
}
</style><g class="cuyn6tgcc"><path class="ovuhgdbbj"/><path class="h0vh9ebea"/></g>`,
		"fallback": "coolicons:book-open-bulk-round",
	});
}

export default Component;
