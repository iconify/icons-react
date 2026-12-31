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

.tb47k8wdh {
  d: path("M8.464 3.464A5.002 5.002 0 0 1 17 7a1 1 0 0 1-2 0a3 3 0 1 0-6 0a1 1 0 0 1-2 0a5 5 0 0 1 1.464-3.536M15 13a1 1 0 0 1 0 2H9a1 1 0 0 1 0-2Z");
}

.tckc00nel {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 11a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 22H9a5 5 0 0 1-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="tckc00nel"/><path class="tb47k8wdh"/></g>`,
		"fallback": "coolicons:shopping-bag-minus-bulk-round",
	});
}

export default Component;
