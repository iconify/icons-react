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

.uiip87bwm {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3.196 21.981a1 1 0 0 1-1.177-1.177l.935-4.673a9.944 9.944 0 1 1 18.986-4.42a1 1 0 0 1-1.205 1.008a4.5 4.5 0 0 0-.951-.099h-3.565c-2.352 0-4.219 1.75-4.219 4.13c.001 1.35.626 2.508 1.547 3.462a1 1 0 0 1-.628 1.69a9.96 9.96 0 0 1-5.05-.856Z");
}
</style><g class="cuyn6tgcc"><path class="uiip87bwm"/><path class="s497fnb2p"/></g>`,
		"fallback": "coolicons:chat-circle-heart-corner-bulk-round",
	});
}

export default Component;
