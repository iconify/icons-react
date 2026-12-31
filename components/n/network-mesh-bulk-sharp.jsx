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

.h-6qk7bfi {
  d: path("M7.829 4h8.342A3 3 0 1 1 20 7.829v8.342A3 3 0 1 1 16.171 20H7.829A3 3 0 1 1 4 16.171V7.829A3 3 0 1 1 7.829 4m-2.122.293a.999.999 0 1 0-1.414 1.414a.999.999 0 1 0 1.414-1.414M18 5a1 1 0 1 0 2 0a1 1 0 0 0-2 0M7.708 6.293L12 10.586l4.292-4.293A3 3 0 0 1 16.171 6H7.829q-.053.15-.121.293M6 7.829v8.342q.15.053.293.121L10.586 12L6.293 7.708A3 3 0 0 1 6 7.829m12 8.342V7.829a3 3 0 0 1-.293-.121L13.414 12l4.293 4.292q.143-.068.293-.121M7.829 18h8.342q.053-.15.121-.293L12 13.414l-4.292 4.293q.068.143.121.293M6 19a1 1 0 1 0-2 0a1 1 0 0 0 2 0m13-1a1 1 0 1 0 0 2a1 1 0 0 0 0-2");
}

.qm8etbb7l {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 5a3 3 0 1 1 6 0a3 3 0 0 1-6 0m14 0a3 3 0 1 1 6 0a3 3 0 0 1-6 0M2 19a3 3 0 1 1 6 0a3 3 0 0 1-6 0m14 0a3 3 0 1 1 6 0a3 3 0 0 1-6 0");
}
</style><g class="cuyn6tgcc"><path class="qm8etbb7l"/><path class="h-6qk7bfi"/></g>`,
		"fallback": "coolicons:network-mesh-bulk-sharp",
	});
}

export default Component;
