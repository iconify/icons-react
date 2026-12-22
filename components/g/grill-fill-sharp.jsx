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
		"content": `<style>.mj4j5h71q {
  fill: currentColor;
  d: path("M7 3a1 1 0 0 1 2 0v2a1 1 0 0 1-2 0Zm4 0a1 1 0 0 1 2 0v2a1 1 0 0 1-2 0Zm4 0a1 1 0 0 1 2 0v2a1 1 0 0 1-2 0ZM3 8h18a1 1 0 0 1 0 2h-.16a9.08 9.08 0 0 1-3.644 5.426l1.753 5.258a1.001 1.001 0 0 1-1.898.632l-1.64-4.92a9.07 9.07 0 0 1-6.822 0l-1.64 4.92a1.001 1.001 0 0 1-1.898-.632l1.753-5.258A9.08 9.08 0 0 1 3.16 10H3a1 1 0 0 1 0-2");
}
</style><path class="mj4j5h71q"/>`,
		"fallback": "coolicons:grill-fill-sharp",
	});
}

export default Component;
