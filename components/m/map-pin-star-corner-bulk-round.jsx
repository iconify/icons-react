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

.o9vfgkztj {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m14.586 14.424l-.023.003a3.02 3.02 0 0 0-2.307 1.74c-.143.313-.23.648-.26.99a1 1 0 0 1-.027.16l-1 3.93a.998.998 0 0 1-1.524.585a20 20 0 0 1-2.482-1.956C4.192 17.322 2.001 13.878 2 10a7.9 7.9 0 0 1 .629-3.114a8.02 8.02 0 0 1 4.257-4.257a8.004 8.004 0 0 1 10.485 4.257c.645 1.527.754 3.099.505 4.719a1 1 0 0 1-.711.809c-.388.111-.75.3-1.063.556a3 3 0 0 0-.761.929a1 1 0 0 1-.755.525");
}

.s_a-sbc5s {
  d: path("M7.236 7.832a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338m2.057 1.875a.999.999 0 1 0 1.414-1.414a.999.999 0 1 0-1.414 1.414m9.601 5.146l.666 1.331l1.581.226a1.001 1.001 0 0 1 .566 1.697l-1.136 1.136l.215 1.293a1 1 0 0 1-.392.968a1 1 0 0 1-1.041.09L18 20.918l-1.353.676a1 1 0 0 1-1.041-.09a1 1 0 0 1-.392-.968l.215-1.293l-1.136-1.136a1.001 1.001 0 0 1 .566-1.697l1.581-.226l.666-1.331a.998.998 0 0 1 1.788 0");
}
</style><g class="cuyn6tgcc"><path class="o9vfgkztj"/><path class="s_a-sbc5s"/></g>`,
		"fallback": "coolicons:map-pin-star-corner-bulk-round",
	});
}

export default Component;
