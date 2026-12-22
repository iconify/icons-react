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

.me7f-mblr {
  d: path("M2 5a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-6a1 1 0 0 1 0-2h5V6H4v1a1 1 0 0 1-2 0Zm4.504 5.708a8.9 8.9 0 0 1 2.86 1.928a8.9 8.9 0 0 1 1.928 2.86c.471 1.108.711 2.3.708 3.504a1 1 0 0 1-2 0a6.9 6.9 0 0 0-.55-2.724a6.9 6.9 0 0 0-1.5-2.226A6.97 6.97 0 0 0 3 12a1 1 0 0 1 0-2a8.9 8.9 0 0 1 3.504.708m-1.557 3.685a5 5 0 0 1 1.589 1.071A5 5 0 0 1 8 19a1 1 0 0 1-2 0a2.98 2.98 0 0 0-.879-2.121A2.98 2.98 0 0 0 3 16a1 1 0 0 1 0-2a5 5 0 0 1 1.947.393M3.01 18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Z");
}

.so6z9phex {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 7V5a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1a10.9 10.9 0 0 0-.864-4.281a10.9 10.9 0 0 0-2.358-3.497a10.9 10.9 0 0 0-3.497-2.358A10.9 10.9 0 0 0 3 8a1 1 0 0 1-1-1");
}
</style><g class="cuyn6tgcc"><path class="so6z9phex"/><path class="me7f-mblr"/></g>`,
		"fallback": "coolicons:cast-bulk-sharp",
	});
}

export default Component;
