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
		"content": `<style>.a2axkab4k {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10.707 3.293L12.414 5H17a5 5 0 0 1 5 5v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 21H7a5 5 0 0 1-5-5V6a3 3 0 0 1 3-3h5c.265 0 .52.105.707.293");
}

.cuyn6tgcc {
  fill: currentColor;
}

.z5f-k6b9q {
  d: path("M6.158 9.221a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558m-.865 5.072a2.415 2.415 0 0 1 3.414 0l1 1a.415.415 0 0 0 .586 0l2-2a3.83 3.83 0 0 1 5.414 0l3.646 3.646a.999.999 0 1 1-1.414 1.414l-3.646-3.646a1.83 1.83 0 0 0-2.586 0l-2 2a2.415 2.415 0 0 1-3.414 0l-1-1a.415.415 0 0 0-.586 0l-2.646 2.646a.999.999 0 1 1-1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="a2axkab4k"/><path class="z5f-k6b9q"/></g>`,
		"fallback": "coolicons:folder-image-bulk-round",
	});
}

export default Component;
