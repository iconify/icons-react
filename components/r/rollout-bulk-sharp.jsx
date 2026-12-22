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

.s484fwb6z {
  d: path("M7 19v-5a1 1 0 0 1 1-1h5V8a1 1 0 0 1 1-1h7a1 1 0 0 1 0 2h-6v5a1 1 0 0 1-1 1H9v5a1 1 0 0 1-1 1H3a1 1 0 0 1 0-2Z");
}

.tpjn8cgwd {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21.707 7.293a1 1 0 0 1 0 1.414l-3 3a1 1 0 0 1-1.414-1.414L19.586 8l-2.293-2.293a1 1 0 0 1 1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="tpjn8cgwd"/><path class="s484fwb6z"/></g>`,
		"fallback": "coolicons:rollout-bulk-sharp",
	});
}

export default Component;
