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

.jcydlps6t {
  d: path("M19 10h-4a3 3 0 0 1-3-3V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-3a.997.997 0 0 0 1 1h1.586L14 5.414Zm-7 9H6v5a1 1 0 0 1-2 0v-5H3a1 1 0 0 1 0-2h4a1 1 0 0 1 0 2m5 .197l1.168-1.752a1 1 0 0 1 1.664 1.11L13.202 18l1.63 2.445a1 1 0 0 1-1.664 1.11L12 19.803l-1.168 1.752a1 1 0 0 1-1.664-1.11L10.798 18l-1.63-2.445a1 1 0 0 1 1.664-1.11ZM21 16h-1v5a1 1 0 0 1-2 0v-5h-1a1 1 0 0 1 0-2h4a1 1 0 0 1 0 2");
}

.s08kymbsg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.707 8.293A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM13 7a2 2 0 0 0 2 2h3l-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="s08kymbsg"/><path class="jcydlps6t"/></g>`,
		"fallback": "coolicons:file-txt-bulk-round",
	});
}

export default Component;
