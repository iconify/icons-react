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

.k_v93ubdp {
  d: path("M7.393 5.053A5 5 0 0 1 17 7a1 1 0 0 1-2 0a2.998 2.998 0 0 0-4.962-2.269A3 3 0 0 0 9 7a1 1 0 0 1-2 0c0-.67.132-1.329.393-1.947");
}

.tckc00nel {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 11a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 22H9a5 5 0 0 1-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="tckc00nel"/><path class="k_v93ubdp"/></g>`,
		"fallback": "coolicons:shopping-bag-bulk-round",
	});
}

export default Component;
