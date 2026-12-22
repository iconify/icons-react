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

.gdnigkber {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 3h8a3 3 0 0 1 3 3v12c0 .285-.076.563-.225.806c-.624 1.009-2.073.939-3.064.629a4.9 4.9 0 0 1-1.266-.603L12 17.202l-2.445 1.63a4.9 4.9 0 0 1-1.266.603c-.991.31-2.44.38-3.064-.629A1.54 1.54 0 0 1 5 18V6a3 3 0 0 1 3-3");
}

.x4uqrlc3s {
  d: path("M16 3a3 3 0 0 1 3 3v12c0 .285-.076.563-.225.806c-.624 1.009-2.073.939-3.064.629a4.9 4.9 0 0 1-1.266-.603L12 17.202l-2.445 1.63a4.9 4.9 0 0 1-1.266.603c-.991.31-2.44.38-3.064-.629A1.54 1.54 0 0 1 5 18V6a3 3 0 0 1 3-3Zm-4 2H8a.997.997 0 0 0-1 1v11.641c.495.006 1.039-.202 1.445-.473l3-2a1 1 0 0 1 1.11 0l3 2c.406.271.95.479 1.445.473V6a1 1 0 0 0-1-1Z");
}
</style><g class="cuyn6tgcc"><path class="gdnigkber"/><path class="x4uqrlc3s"/></g>`,
		"fallback": "coolicons:bookmark-bulk",
	});
}

export default Component;
