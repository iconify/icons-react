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

.g1pumq3_g {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 15a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v2a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4Z");
}

.sdhv85b5f {
  d: path("M4 8a1 1 0 0 1-2 0V4a1 1 0 0 1 2 0v1h16V4a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0V7H4Zm3 7a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0Zm4-1a1 1 0 0 1-2 0v-2a1 1 0 0 1 2 0Zm4 0a1 1 0 0 1-2 0v-2a1 1 0 0 1 2 0Zm4 1a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0Z");
}
</style><g class="cuyn6tgcc"><path class="g1pumq3_g"/><path class="sdhv85b5f"/></g>`,
		"fallback": "coolicons:ruler-measure-bulk-round",
	});
}

export default Component;
