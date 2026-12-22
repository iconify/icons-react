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

.gy-7e1nqa {
  d: path("M19.707 8.293A1 1 0 0 1 19 10h-4a3 3 0 0 1-3-3V3a1 1 0 0 1 1.698-.716l.009.008v.001ZM14 7a1 1 0 0 0 1 1h1.586L14 5.414Zm5.56 9.184l1.581.226a1.001 1.001 0 0 1 .566 1.697l-1.136 1.136l.215 1.293a1 1 0 0 1-.392.968a1 1 0 0 1-1.041.09L18 20.918l-1.353.676a1 1 0 0 1-1.041-.09a1 1 0 0 1-.392-.968l.215-1.293l-1.136-1.136a1.001 1.001 0 0 1 .566-1.697l1.581-.226l.666-1.331a.998.998 0 0 1 1.788 0Z");
}

.rxyverbfm {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.707 8.293A1 1 0 0 1 20 9v2.422a1 1 0 0 1-1.25.968a2.98 2.98 0 0 0-1.966.162a3 3 0 0 0-1.443 1.347a1 1 0 0 1-.755.525l-.023.003a3.005 3.005 0 0 0-1.688 5.098l.049.049c.213.213.319.511.288.811q-.028.27-.009.54A1 1 0 0 1 12.206 22H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM13 6a2 2 0 0 0 2 2h2l-4-4Z");
}
</style><g class="cuyn6tgcc"><path class="rxyverbfm"/><path class="gy-7e1nqa"/></g>`,
		"fallback": "coolicons:file-star-corner-bulk-round",
	});
}

export default Component;
