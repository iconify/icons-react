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
		"content": `<style>.a3d62vbws {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.894 2.553l2.766 5.531l6.481.926a1.001 1.001 0 0 1 .566 1.697l-4.636 4.636l.915 5.493a1 1 0 0 1-.392.968a1 1 0 0 1-1.041.09L12 19.118l-5.553 2.776a1 1 0 0 1-1.041-.09a1 1 0 0 1-.392-.968l.915-5.493l-4.636-4.636a1.001 1.001 0 0 1 .566-1.697l6.481-.926l2.766-5.531a.998.998 0 0 1 1.788 0");
}

.bxv8v0bav {
  d: path("m15.66 8.084l6.481.926a1.001 1.001 0 0 1 .566 1.697l-4.636 4.636l.915 5.493a1 1 0 0 1-.392.968a1 1 0 0 1-1.041.09L12 19.118l-5.553 2.776a1 1 0 0 1-1.041-.09a1 1 0 0 1-.392-.968l.915-5.493l-4.636-4.636a1.001 1.001 0 0 1 .566-1.697l6.481-.926l2.766-5.531a.998.998 0 0 1 1.788 0ZM12 5.236L9.894 9.447a1 1 0 0 1-.753.543l-5.02.717l3.586 3.586a1 1 0 0 1 .279.871l-.677 4.063l4.244-2.121a1 1 0 0 1 .894 0l4.244 2.121l-.677-4.063a1 1 0 0 1 .279-.871l3.586-3.586l-5.02-.717a1 1 0 0 1-.753-.543Z");
}

.cuyn6tgcc {
  fill: currentColor;
}
</style><g class="cuyn6tgcc"><path class="a3d62vbws"/><path class="bxv8v0bav"/></g>`,
		"fallback": "coolicons:star-bulk-sharp",
	});
}

export default Component;
