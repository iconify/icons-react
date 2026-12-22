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

.hujuvcc4z {
  d: path("M17 7v1a5 5 0 0 1-.999 3H21a1 1 0 0 1 1 1a5 5 0 0 1-1.464 3.536A4.98 4.98 0 0 1 17 17h-1a5 5 0 0 1-3-.999V21a1 1 0 0 1-1 1a5 5 0 0 1-3.536-1.464A4.98 4.98 0 0 1 7 17v-1c0-1.083.348-2.134.999-3H3a1 1 0 0 1-1-1a5 5 0 0 1 1.464-3.536A4.98 4.98 0 0 1 7 7h1c1.083 0 2.134.348 3 .999V3a1 1 0 0 1 1-1a5 5 0 0 1 3.536 1.464A4.98 4.98 0 0 1 17 7m-4 3.83A3.01 3.01 0 0 0 15 8V7c0-1.27-.804-2.405-2-2.83Zm-2.17.17A3.01 3.01 0 0 0 8 9H7c-1.27 0-2.405.804-2.83 2Zm.17 2.17A3.01 3.01 0 0 0 9 16v1c0 1.27.804 2.405 2 2.83Zm2.17-.17A3.01 3.01 0 0 0 16 15h1c1.27 0 2.405-.804 2.83-2Zm-2.071 0H11l.127.128z");
}

.igaeby5jz {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17 7v1a5 5 0 0 1-.999 3H21a1 1 0 0 1 1 1a4.9 4.9 0 0 1-.394 1.946a5 5 0 0 1-1.071 1.589A4.97 4.97 0 0 1 17 17h-1a5 5 0 0 1-3-.999V21a1 1 0 0 1-1 1a4.97 4.97 0 0 1-3.536-1.465A4.97 4.97 0 0 1 7 17v-1c0-1.084.348-2.134.998-3H3a1 1 0 0 1-1-1a5 5 0 0 1 .393-1.947a5 5 0 0 1 1.071-1.589A4.98 4.98 0 0 1 7 7h1c1.083 0 2.134.348 3 .999V3a1 1 0 0 1 1-1a4.95 4.95 0 0 1 1.946.393a5 5 0 0 1 1.589 1.071A4.98 4.98 0 0 1 17 7");
}
</style><g class="cuyn6tgcc"><path class="igaeby5jz"/><path class="hujuvcc4z"/></g>`,
		"fallback": "coolicons:pinwheel-bulk-round",
	});
}

export default Component;
