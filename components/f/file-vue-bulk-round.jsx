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

.yvexocc2h {
  d: path("M19 10h-4a3 3 0 0 1-3-3V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-3a.997.997 0 0 0 1 1h1.586L14 5.414ZM5 17.838l1.051-3.154a1.001 1.001 0 0 1 1.898.632l-2 6a1 1 0 0 1-1.898 0l-2-6A.999.999 0 0 1 3.2 14.02c.35.072.636.325.749.664ZM11 19a1 1 0 0 0 2 0v-4a1 1 0 0 1 2 0v4a3 3 0 1 1-6 0v-4a1 1 0 0 1 2 0Zm7-3v1h2a1 1 0 0 1 0 2h-2v1h3a1 1 0 0 1 0 2h-4a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h4a1 1 0 0 1 0 2Z");
}
</style><g class="cuyn6tgcc"><path class="s08kymbsg"/><path class="yvexocc2h"/></g>`,
		"fallback": "coolicons:file-vue-bulk-round",
	});
}

export default Component;
