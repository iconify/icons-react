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

.sx01thbrm {
  d: path("M10 3.996V4a2 2 0 0 0 4 0q0-.192.072-.371A1 1 0 0 1 14.988 3H15q.192 0 .371.072l5 2C21.177 5.394 22 6.056 22 7v3a2 2 0 0 1-2 2h-1v4a5 5 0 0 1-1.464 3.536A5 5 0 0 1 14 21h-4a5 5 0 0 1-5-5v-4H4a2 2 0 0 1-2-2V7c0-.944.823-1.606 1.629-1.928l4.999-2q.174-.069.359-.072H9a1 1 0 0 1 1 .996M8.244 5.379L4.371 6.928A1.2 1.2 0 0 0 4 7.143V10h1a2 2 0 0 1 2 2v4a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3v-4a2 2 0 0 1 2-2h1V7.143a1.2 1.2 0 0 0-.371-.215l-3.873-1.549a4.002 4.002 0 0 1-7.512 0");
}

.t2h0jlbxh {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8.629 3.072A.998.998 0 0 1 10 4a2 2 0 1 0 4 0a1 1 0 0 1 1.371-.928l5 2C21.177 5.394 22 6.056 22 7v3a2 2 0 0 1-2 2h-1v4a5 5 0 0 1-1.464 3.536A5 5 0 0 1 14 21h-4a5 5 0 0 1-5-5v-4H4a2 2 0 0 1-2-2V7c0-.944.823-1.606 1.629-1.928Z");
}
</style><g class="cuyn6tgcc"><path class="t2h0jlbxh"/><path class="sx01thbrm"/></g>`,
		"fallback": "coolicons:shirt-bulk-round",
	});
}

export default Component;
