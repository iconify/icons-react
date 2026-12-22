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

.wpiry6baf {
  d: path("M19 10h-4a3 3 0 0 1-3-3V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-3a.997.997 0 0 0 1 1h1.586L14 5.414Zm-9 9.197l1.168-1.752a1 1 0 0 1 1.664 1.11L6.202 18l1.63 2.445a1 1 0 0 1-1.664 1.11L5 19.803l-1.168 1.752a1 1 0 0 1-1.664-1.11L3.798 18l-1.63-2.445a1 1 0 0 1 1.664-1.11Zm5.832-1.752L12 16.197l1.168-1.752A1 1 0 0 1 15 15v6a1 1 0 0 1-2 0v-2.697l-.168.252a1 1 0 0 1-1.664 0L11 18.303V21a1 1 0 0 1-2 0v-6a1 1 0 0 1 1.832-.555M18 20h3a1 1 0 0 1 0 2h-4a1 1 0 0 1-1-1v-6a1 1 0 0 1 2 0Z");
}
</style><g class="cuyn6tgcc"><path class="s08kymbsg"/><path class="wpiry6baf"/></g>`,
		"fallback": "coolicons:file-xml-bulk-round",
	});
}

export default Component;
