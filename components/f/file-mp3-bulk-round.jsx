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

.j0l7d-b-t {
  d: path("M19 10h-4a3 3 0 0 1-3-3V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-3a.997.997 0 0 0 1 1h1.586L14 5.414ZM2 15a1 1 0 0 1 1.832-.555L5 16.197l1.168-1.752A1 1 0 0 1 8 15v6a1 1 0 0 1-2 0v-2.697l-.168.252a1 1 0 0 1-1.664 0L4 18.303V21a1 1 0 0 1-2 0Zm7 0a1 1 0 0 1 1-1h2a3 3 0 1 1 0 6h-1v1a1 1 0 0 1-2 0Zm12.707.707l-1.481 1.481c.664.227 1.249.693 1.553 1.333c.461.972.18 2.087-.634 2.775c-.599.505-1.373.704-2.145.704h-2a1 1 0 0 1 0-2h2c1.329 0 1.329-1 0-1h-1a1.002 1.002 0 0 1-.707-1.707L18.586 16H17a1 1 0 0 1 0-2h4a1.002 1.002 0 0 1 .707 1.707M11 16v2h1a1 1 0 0 0 0-2Z");
}

.s08kymbsg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.707 8.293A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM13 7a2 2 0 0 0 2 2h3l-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="s08kymbsg"/><path class="j0l7d-b-t"/></g>`,
		"fallback": "coolicons:file-mp3-bulk-round",
	});
}

export default Component;
