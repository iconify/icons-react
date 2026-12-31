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

.nvwl0cbat {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 18v-4a1 1 0 0 1 1-1c.394.001.785-.077 1.149-.229c.365-.151.696-.372.974-.652a1 1 0 0 1 1.001-.25a3 3 0 0 0 2.997-.748l3-3A3 3 0 0 0 15 6a1 1 0 0 1 1-1h1a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3");
}

.s1nig9brj {
  d: path("M8.293 8.293L9.586 7H7l-.05.001h-.001A.984.984 0 0 0 6 8v2a1 1 0 0 1-2 0V7.999c0-.796.317-1.56.881-2.122A3 3 0 0 1 7 5h2.586L8.293 3.707a.999.999 0 1 1 1.414-1.414l3 3a1 1 0 0 1 0 1.414l-3 3a.999.999 0 1 1-1.414-1.414");
}
</style><g class="cuyn6tgcc"><path class="nvwl0cbat"/><path class="s1nig9brj"/></g>`,
		"fallback": "coolicons:rotate-right-bulk",
	});
}

export default Component;
