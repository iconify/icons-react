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
		"content": `<style>.awo3odbam {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10.707 3.293L12.414 5H19a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h5c.265 0 .52.105.707.293");
}

.cuyn6tgcc {
  fill: currentColor;
}

.jv3e1d67k {
  d: path("M6.158 9.221a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558m-.865 5.072a2.415 2.415 0 0 1 3.414 0l1 1a.415.415 0 0 0 .586 0l3-3a2.415 2.415 0 0 1 3.414 0l5 5a.999.999 0 1 1-1.414 1.414l-5-5a.415.415 0 0 0-.586 0l-3 3a2.415 2.415 0 0 1-3.414 0l-1-1a.415.415 0 0 0-.586 0l-3 3a.999.999 0 1 1-1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="awo3odbam"/><path class="jv3e1d67k"/></g>`,
		"fallback": "coolicons:folder-image-bulk",
	});
}

export default Component;
