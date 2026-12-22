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

.pj5zc-btx {
  d: path("M19.707 8.293A1 1 0 0 1 19 10h-4a3 3 0 0 1-3-3V3a1 1 0 0 1 1.698-.716l.009.008v.001ZM14 7a1 1 0 0 0 1 1h1.586L14 5.414Zm1 9a3 3 0 1 1 6 0v.267A2 2 0 0 1 22 18v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2c0-.715.38-1.376 1-1.733Zm4 0a1 1 0 0 0-2 0Z");
}

.zkj9nmbex {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.707 8.293c.398.398.338 1.006.135 1.486A2 2 0 0 1 18 11a5 5 0 0 0-1.698.298a5 5 0 0 0-1.472.834a4.97 4.97 0 0 0-1.745 2.917a1 1 0 0 1-.203.436A4 4 0 0 0 12 18v2c-.002.268.023.538.075.8a1 1 0 0 1-.98 1.2H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h6c.265 0 .52.105.707.293ZM13 6a2 2 0 0 0 2 2h2l-4-4Z");
}
</style><g class="cuyn6tgcc"><path class="zkj9nmbex"/><path class="pj5zc-btx"/></g>`,
		"fallback": "coolicons:file-lock-corner-bulk",
	});
}

export default Component;
