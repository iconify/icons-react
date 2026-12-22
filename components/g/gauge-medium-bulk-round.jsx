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
		"content": `<style>.ah1jmlbyw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M18 20H6a1 1 0 0 1-.707-.293A9.483 9.483 0 0 1 12 3.515a9.482 9.482 0 0 1 6.707 16.192A1 1 0 0 1 18 20");
}

.cuyn6tgcc {
  fill: currentColor;
}

.y6tt0vvyw {
  d: path("M11 13V9a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0");
}
</style><g class="cuyn6tgcc"><path class="ah1jmlbyw"/><path class="y6tt0vvyw"/></g>`,
		"fallback": "coolicons:gauge-medium-bulk-round",
	});
}

export default Component;
