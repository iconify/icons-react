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
		"content": `<style>.bf8mobbzu {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12.206 22H6a3 3 0 0 1-3-3v-8.092c0-.865.374-1.689 1.024-2.258l6-5.251a3.004 3.004 0 0 1 3.951 0l6.001 5.25A3 3 0 0 1 21 10.908v.922a1 1 0 0 1-1.499.867a3 3 0 0 0-1.139-.38a3 3 0 0 0-1.196.097c-.389.111-.75.3-1.064.556a3 3 0 0 0-.761.929a1 1 0 0 1-.755.525l-.023.003a3.005 3.005 0 0 0-1.688 5.098l.049.049c.213.213.319.511.288.811q-.028.27-.009.54A1 1 0 0 1 12.206 22");
}

.cuyn6tgcc {
  fill: currentColor;
}

.i25ofqyzo {
  d: path("m14.859 16.41l1.581-.226l.666-1.331a.998.998 0 0 1 1.788 0l.666 1.331l1.581.226a1.001 1.001 0 0 1 .566 1.697l-1.136 1.136l.215 1.293a1 1 0 0 1-.392.968a1 1 0 0 1-1.041.09L18 20.918l-1.353.676a1 1 0 0 1-1.041-.09a1 1 0 0 1-.392-.968l.215-1.293l-1.136-1.136a1.001 1.001 0 0 1 .566-1.697");
}
</style><g class="cuyn6tgcc"><path class="bf8mobbzu"/><path class="i25ofqyzo"/></g>`,
		"fallback": "coolicons:house-star-corner-bulk",
	});
}

export default Component;
