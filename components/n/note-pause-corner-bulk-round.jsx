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

.d8ucyfb6c {
  d: path("M17 21a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0Zm4 0a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0Z");
}

.z4fhnpb5b {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21 8v3a1 1 0 0 1-1 1h-4a2.99 2.99 0 0 0-3 3v5a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5");
}
</style><g class="cuyn6tgcc"><path class="z4fhnpb5b"/><path class="d8ucyfb6c"/></g>`,
		"fallback": "coolicons:note-pause-corner-bulk-round",
	});
}

export default Component;
