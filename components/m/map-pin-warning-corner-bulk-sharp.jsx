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

.fdj48h1pb {
  d: path("M7 9a3 3 0 1 1 6 0a3 3 0 0 1-6 0m2 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m10 6v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}

.w3c1qccyc {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15 15v2.429c0 .237-.084.466-.237.647a20.4 20.4 0 0 1-4.206 3.755a1 1 0 0 1-1.112.001c-1.854-1.237-3.557-2.817-4.876-4.616a14 14 0 0 1-1.832-3.314A10.9 10.9 0 0 1 2 10a8 8 0 0 1 16 0q0 .632-.076 1.26a1 1 0 0 1-.726.843A3 3 0 0 0 15 15");
}
</style><g class="cuyn6tgcc"><path class="w3c1qccyc"/><path class="fdj48h1pb"/></g>`,
		"fallback": "coolicons:map-pin-warning-corner-bulk-sharp",
	});
}

export default Component;
