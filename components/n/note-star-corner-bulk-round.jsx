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

.i25ofqyzo {
  d: path("m14.859 16.41l1.581-.226l.666-1.331a.998.998 0 0 1 1.788 0l.666 1.331l1.581.226a1.001 1.001 0 0 1 .566 1.697l-1.136 1.136l.215 1.293a1 1 0 0 1-.392.968a1 1 0 0 1-1.041.09L18 20.918l-1.353.676a1 1 0 0 1-1.041-.09a1 1 0 0 1-.392-.968l.215-1.293l-1.136-1.136a1.001 1.001 0 0 1 .566-1.697");
}

.jwq8juboz {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m14.586 14.424l-.023.003a3.004 3.004 0 0 0-1.85 4.922A1 1 0 0 1 11.954 21H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v3.83a1 1 0 0 1-1.499.867a3 3 0 0 0-1.139-.38a3 3 0 0 0-1.196.097c-.389.111-.75.3-1.064.556a3 3 0 0 0-.761.929a1 1 0 0 1-.755.525");
}
</style><g class="cuyn6tgcc"><path class="jwq8juboz"/><path class="i25ofqyzo"/></g>`,
		"fallback": "coolicons:note-star-corner-bulk-round",
	});
}

export default Component;
