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

.glocanv3z {
  d: path("m1.293 21.293l20-20a.999.999 0 1 1 1.414 1.414l-20 20a.999.999 0 1 1-1.414-1.414M7.158 8.221a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558");
}

.yo7dm0buz {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m16.707 7.293l-9.414 9.414l-3-3C3.578 12.992 3 12.039 3 11V6a3 3 0 0 1 3-3h5c1.039 0 1.992.578 2.707 1.293Zm.707 3.535l1.414-1.414l.879.879a2.414 2.414 0 0 1 0 3.414l-6 6a2.414 2.414 0 0 1-3.414 0l-.879-.879Z");
}
</style><g class="cuyn6tgcc"><path class="yo7dm0buz"/><path class="glocanv3z"/></g>`,
		"fallback": "coolicons:tag-off-bulk",
	});
}

export default Component;
