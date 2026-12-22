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

.jhkjqrm1e {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.781 12.62h-3.562c-1.741 0-3.324.983-3.953 2.63a4.2 4.2 0 0 0-.267 1.705A1 1 0 0 1 11 18H7.414l-3.707 3.707A1 1 0 0 1 2 21V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v8.753a1 1 0 0 1-1.217.976a4.5 4.5 0 0 0-1-.109Z");
}

.s497fnb2p {
  d: path("M18 15.229a3 3 0 0 1 1.781-.604c.857 0 1.674.421 2.033 1.224a2.2 2.2 0 0 1 .186.901c-.001 1.587-1.757 2.865-3.027 3.606a9 9 0 0 1-.526.288a1 1 0 0 1-.894 0a11 11 0 0 1-1.653-1.032c-.9-.675-1.899-1.65-1.9-2.862c0-.614.245-1.209.719-1.609c.844-.71 2.095-.634 3.006-.095q.142.084.275.183");
}
</style><g class="cuyn6tgcc"><path class="jhkjqrm1e"/><path class="s497fnb2p"/></g>`,
		"fallback": "coolicons:chat-heart-corner-bulk-sharp",
	});
}

export default Component;
