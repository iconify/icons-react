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

.s497fnb2p {
  d: path("M18 15.229a3 3 0 0 1 1.781-.604c.857 0 1.674.421 2.033 1.224a2.2 2.2 0 0 1 .186.901c-.001 1.587-1.757 2.865-3.027 3.606a9 9 0 0 1-.526.288a1 1 0 0 1-.894 0a11 11 0 0 1-1.653-1.032c-.9-.675-1.899-1.65-1.9-2.862c0-.614.245-1.209.719-1.609c.844-.71 2.095-.634 3.006-.095q.142.084.275.183");
}

.vqxyofbcw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 19V5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v6.753a1 1 0 0 1-1.217.976a4.5 4.5 0 0 0-1-.109h-3.564c-1.741 0-3.324.983-3.953 2.63a4.2 4.2 0 0 0-.267 1.705A1 1 0 0 1 11 18H8c-.478 0-.973.388-1.294.708l-1.999 1.999a1.36 1.36 0 0 1-1.186.382C2.572 20.928 2 19.898 2 19");
}
</style><g class="cuyn6tgcc"><path class="vqxyofbcw"/><path class="s497fnb2p"/></g>`,
		"fallback": "coolicons:chat-heart-corner-bulk",
	});
}

export default Component;
