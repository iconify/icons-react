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

.igupknbrl {
  d: path("M19 10h-4a3 3 0 0 1-3-3V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-3a.997.997 0 0 0 1 1h1.586L14 5.414ZM2 15a1 1 0 0 1 1-1h2a3 3 0 1 1 0 6H4v1a1 1 0 0 1-2 0Zm8.832-.555L13 17.697V15a1 1 0 0 1 2 0v6a1 1 0 0 1-1.832.555L11 18.303V21a1 1 0 0 1-2 0v-6a1 1 0 0 1 1.832-.555M18 17v2c0 .548.452.994 1 1h1v-1a1 1 0 0 1 0-2h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-2a3.01 3.01 0 0 1-3-3v-2a3.01 3.01 0 0 1 3-3h2a1 1 0 0 1 0 2h-2a1.01 1.01 0 0 0-1 1M4 16v2h1a1 1 0 0 0 0-2Z");
}

.s08kymbsg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.707 8.293A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM13 7a2 2 0 0 0 2 2h3l-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="s08kymbsg"/><path class="igupknbrl"/></g>`,
		"fallback": "coolicons:file-png-bulk-round",
	});
}

export default Component;
