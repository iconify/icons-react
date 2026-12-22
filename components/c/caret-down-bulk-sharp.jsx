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

.d41dehb8x {
  d: path("M16 9a1.002 1.002 0 0 1 .707 1.707l-4 4a1 1 0 0 1-1.414 0l-4-4A1 1 0 0 1 8 9Zm-5.586 2L12 12.586L13.586 11Z");
}

.h9cmo8gbn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 9h8a1.002 1.002 0 0 1 .707 1.707l-4 4a1 1 0 0 1-1.414 0l-4-4A1 1 0 0 1 8 9");
}
</style><g class="cuyn6tgcc"><path class="h9cmo8gbn"/><path class="d41dehb8x"/></g>`,
		"fallback": "coolicons:caret-down-bulk-sharp",
	});
}

export default Component;
