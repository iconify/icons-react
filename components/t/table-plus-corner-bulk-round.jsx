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

.t0bntxbqi {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20 12h-1.8l-.05-.001a3.004 3.004 0 0 0-3.078 2.324a1 1 0 0 1-.749.749c-.488.111-.94.344-1.313.677a1 1 0 0 1-.663.251H12v4a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v3a1 1 0 0 1-1 1");
}

.xkuzbistu {
  d: path("M13 8h7a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2h7V4a1 1 0 0 1 2 0Zm-1.465 6a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2ZM19 21a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0v2h2a1 1 0 0 1 0 2h-2Z");
}
</style><g class="cuyn6tgcc"><path class="t0bntxbqi"/><path class="xkuzbistu"/></g>`,
		"fallback": "coolicons:table-plus-corner-bulk-round",
	});
}

export default Component;
