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

.riis51qtn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12");
}

.yhavq8b9x {
  d: path("M9 16V8a1 1 0 0 1 1-1h2a3 3 0 0 1 1.436 5.635l1.458 2.918a1 1 0 1 1-1.788.894L11.382 13H11v3a1 1 0 0 1-2 0m2-7v2h1a1 1 0 0 0 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="riis51qtn"/><path class="yhavq8b9x"/></g>`,
		"fallback": "coolicons:registered-bulk-sharp",
	});
}

export default Component;
