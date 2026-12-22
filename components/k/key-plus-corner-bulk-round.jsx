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

.gmbz1-b6a {
  d: path("m12.293 3.293l1-1a.999.999 0 1 1 1.414 1.414L14.414 4l1.293 1.293a1 1 0 0 1-.845 1.697a1.001 1.001 0 0 1-1.698.846l-1.292-1.293l-3.165 3.164a.999.999 0 1 1-1.414-1.414ZM19 17h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0Z");
}

.y9kbw7bwk {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8.707 8.293a3.83 3.83 0 1 1-5.416 5.416a3.83 3.83 0 0 1 5.416-5.416");
}
</style><g class="cuyn6tgcc"><path class="y9kbw7bwk"/><path class="gmbz1-b6a"/></g>`,
		"fallback": "coolicons:key-plus-corner-bulk-round",
	});
}

export default Component;
