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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.gy53uu69y {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.471 21H8a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h8c1.298 0 2.452.618 3.183 1.577M8 9V7a4 4 0 0 1 8 0v2m4 11a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}

.o939-ob5n {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m19.183 10.577l-.787.6a6.832 6.832 0 0 0-6.925 8.845V21H8a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h8a3.98 3.98 0 0 1 3.183 1.577");
}
</style><g class="ft5dv1b6b"><path class="o939-ob5n"/><path class="gy53uu69y"/></g>`,
		"fallback": "coolicons:lock-search-corner-duotone-round",
	});
}

export default Component;
