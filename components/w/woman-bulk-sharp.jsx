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
		"content": `<style>.cu0a30bpg {
  d: path("M9 5a3 3 0 1 1 6 0a3 3 0 0 1-6 0");
}

.cuyn6tgcc {
  fill: currentColor;
}

.k5ub4p80n {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 5a3 3 0 1 1 6 0a3 3 0 0 1-6 0m4 4c.359 0 .69.192.868.504l4 7A1 1 0 0 1 17 18h-2v3a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-3H7a1 1 0 0 1-.868-1.496l4-7A1 1 0 0 1 11 9Z");
}
</style><g class="cuyn6tgcc"><path class="k5ub4p80n"/><path class="cu0a30bpg"/></g>`,
		"fallback": "coolicons:woman-bulk-sharp",
	});
}

export default Component;
