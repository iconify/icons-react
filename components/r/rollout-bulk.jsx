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

.tpjn8cgwd {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21.707 7.293a1 1 0 0 1 0 1.414l-3 3a1 1 0 0 1-1.414-1.414L19.586 8l-2.293-2.293a1 1 0 0 1 1.414-1.414Z");
}

.veizsvbta {
  d: path("M7 19v-4a2 2 0 0 1 2-2h4V9a2 2 0 0 1 2-2h6a1 1 0 0 1 0 2h-6v4a2 2 0 0 1-2 2H9v4a2 2 0 0 1-2 2H3a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="tpjn8cgwd"/><path class="veizsvbta"/></g>`,
		"fallback": "coolicons:rollout-bulk",
	});
}

export default Component;
