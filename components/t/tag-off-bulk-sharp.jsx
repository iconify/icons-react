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

.f5z87pfti {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m16.707 7.293l-9.414 9.414l-4-4A1 1 0 0 1 3 12V4a1 1 0 0 1 1-1h8c.265 0 .52.105.707.293Zm.707 3.535l1.414-1.414l1.879 1.879a1 1 0 0 1 0 1.414l-8 8a1 1 0 0 1-1.414 0l-1.879-1.879Z");
}

.glocanv3z {
  d: path("m1.293 21.293l20-20a.999.999 0 1 1 1.414 1.414l-20 20a.999.999 0 1 1-1.414-1.414M7.158 8.221a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558");
}
</style><g class="cuyn6tgcc"><path class="f5z87pfti"/><path class="glocanv3z"/></g>`,
		"fallback": "coolicons:tag-off-bulk-sharp",
	});
}

export default Component;
