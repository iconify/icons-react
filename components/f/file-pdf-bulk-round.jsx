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

.s08kymbsg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.707 8.293A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM13 7a2 2 0 0 0 2 2h3l-5-5Z");
}

.yvy-p2mvw {
  d: path("M19 10h-4a3 3 0 0 1-3-3V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-3a.997.997 0 0 0 1 1h1.586L14 5.414ZM2 15a1 1 0 0 1 1-1h2a3 3 0 1 1 0 6H4v1a1 1 0 0 1-2 0Zm9-1c2.555.001 3.999 1.445 4 4c-.001 2.555-1.445 3.999-4 4h-1a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1Zm5 1a1 1 0 0 1 1-1h4a1 1 0 0 1 0 2h-3v1h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0ZM4 16v2h1a1 1 0 0 0 0-2Zm7 0v4c1.441 0 2-.559 2-2s-.559-2-2-2");
}
</style><g class="cuyn6tgcc"><path class="s08kymbsg"/><path class="yvy-p2mvw"/></g>`,
		"fallback": "coolicons:file-pdf-bulk-round",
	});
}

export default Component;
