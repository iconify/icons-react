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

.is7vnxjjo {
  d: path("M18 18V6H6v4a1 1 0 0 1-2 0V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-5a1 1 0 0 1 0-2Zm-8-3v5a1 1 0 0 1-2 0v-2.586l-4.293 4.293a.999.999 0 1 1-1.414-1.414L6.586 16H4a1 1 0 0 1 0-2h5a1 1 0 0 1 1 1");
}

.sufn-o4rl {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 20a1 1 0 0 1-.707-.293l-9-9A1 1 0 0 1 4 10V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1Z");
}
</style><g class="cuyn6tgcc"><path class="sufn-o4rl"/><path class="is7vnxjjo"/></g>`,
		"fallback": "coolicons:external-link-alt-bulk-sharp",
	});
}

export default Component;
