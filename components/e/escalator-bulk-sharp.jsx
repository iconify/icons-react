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

.f-lgbrtmz {
  d: path("M4 5a3 3 0 1 1 6 0a3 3 0 0 1-6 0m2 5a1 1 0 0 1 2 0v3a1 1 0 0 1-2 0Z");
}

.t8h8qwqyk {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 5a3 3 0 1 1 6 0a3 3 0 0 1-6 0M3 16h4.586l8.707-8.707A1 1 0 0 1 17 7h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-1.586l-8.707 8.707A1 1 0 0 1 10 22H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1");
}
</style><g class="cuyn6tgcc"><path class="t8h8qwqyk"/><path class="f-lgbrtmz"/></g>`,
		"fallback": "coolicons:escalator-bulk-sharp",
	});
}

export default Component;
