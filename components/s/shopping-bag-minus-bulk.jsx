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

.nghw7-bhg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 9a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z");
}

.tb47k8wdh {
  d: path("M8.464 3.464A5.002 5.002 0 0 1 17 7a1 1 0 0 1-2 0a3 3 0 1 0-6 0a1 1 0 0 1-2 0a5 5 0 0 1 1.464-3.536M15 13a1 1 0 0 1 0 2H9a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="nghw7-bhg"/><path class="tb47k8wdh"/></g>`,
		"fallback": "coolicons:shopping-bag-minus-bulk",
	});
}

export default Component;
