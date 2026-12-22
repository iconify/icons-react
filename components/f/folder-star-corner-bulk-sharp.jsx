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

.wgde-bcxu {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 3h7c.265 0 .52.105.707.293L12.414 5H21a1 1 0 0 1 1 1v6.511a.999.999 0 0 1-1.573.819l-.703-.492a3 3 0 0 0-3.567.09a3.05 3.05 0 0 0-.818.975a1 1 0 0 1-.753.521l-.023.003a3.004 3.004 0 0 0-1.85 4.922A1 1 0 0 1 11.954 21H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1");
}
</style><g class="cuyn6tgcc"><path class="wgde-bcxu"/><path class="i25ofqyzo"/></g>`,
		"fallback": "coolicons:folder-star-corner-bulk-sharp",
	});
}

export default Component;
