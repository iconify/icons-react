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

.f9f13lbpo {
  d: path("M5 4h12a5 5 0 0 1 5 5v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 20h-2a1 1 0 0 1 0-2h2a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3H5a.997.997 0 0 0-1 1a1 1 0 0 1-2 0a3 3 0 0 1 3-3m1.504 6.708a8.9 8.9 0 0 1 2.86 1.928a8.9 8.9 0 0 1 1.928 2.86c.471 1.108.711 2.3.708 3.504a1 1 0 0 1-2 0a6.9 6.9 0 0 0-.55-2.724a6.9 6.9 0 0 0-1.5-2.226A6.97 6.97 0 0 0 3 12a1 1 0 0 1 0-2a8.9 8.9 0 0 1 3.504.708m-1.557 3.685a5 5 0 0 1 1.589 1.071A5 5 0 0 1 8 19a1 1 0 0 1-2 0a2.98 2.98 0 0 0-.879-2.121A2.98 2.98 0 0 0 3 16a1 1 0 0 1 0-2a5 5 0 0 1 1.947.393M3.01 18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Z");
}

.tv3wsx81o {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 4h12a5 5 0 0 1 5 5v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 20h-2a1 1 0 0 1-1-1a10.9 10.9 0 0 0-.864-4.281a10.9 10.9 0 0 0-2.358-3.497a10.9 10.9 0 0 0-3.497-2.358A10.9 10.9 0 0 0 3 8a1 1 0 0 1-1-1a3 3 0 0 1 3-3");
}
</style><g class="cuyn6tgcc"><path class="tv3wsx81o"/><path class="f9f13lbpo"/></g>`,
		"fallback": "coolicons:cast-bulk-round",
	});
}

export default Component;
