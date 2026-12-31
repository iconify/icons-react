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

.cuyn6tgcc {
  fill: currentColor;
}

.kesvd6gqa {
  d: path("M13 10v1.5h1.5a1 1 0 0 1 0 2H13V15a1 1 0 0 1-2 0v-1.5H9.5a1 1 0 0 1 0-2H11V10a1 1 0 0 1 2 0");
}
</style><g class="cuyn6tgcc"><path class="a3d62vbws"/><path class="kesvd6gqa"/></g>`,
		"fallback": "coolicons:star-plus-bulk-sharp",
	});
}

export default Component;
