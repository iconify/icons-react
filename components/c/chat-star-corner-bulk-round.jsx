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

.ls3382aqs {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 17V7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v5.511a.999.999 0 0 1-1.573.819l-.703-.492a3 3 0 0 0-3.567.09a3.05 3.05 0 0 0-.818.975a1 1 0 0 1-.753.521l-.023.003A3.005 3.005 0 0 0 12.01 17.1a1 1 0 0 1-.995.9H9c-.764 0-1.728.143-2.293.708l-1 .999a1.71 1.71 0 0 1-1.498.485c-.461-.078-.866-.328-1.193-.655a3.4 3.4 0 0 1-.732-1.116A3.7 3.7 0 0 1 2 17");
}
</style><g class="cuyn6tgcc"><path class="ls3382aqs"/><path class="i25ofqyzo"/></g>`,
		"fallback": "coolicons:chat-star-corner-bulk-round",
	});
}

export default Component;
