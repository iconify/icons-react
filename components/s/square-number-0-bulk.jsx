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
		"content": `<style>.a8t_ztbqh {
  d: path("M9 15V9a3 3 0 1 1 6 0v6a3 3 0 1 1-6 0m2-6v6a1 1 0 0 0 2 0V9a1 1 0 0 0-2 0");
}

.cuyn6tgcc {
  fill: currentColor;
}

.qebz58hxe {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Z");
}
</style><g class="cuyn6tgcc"><path class="qebz58hxe"/><path class="a8t_ztbqh"/></g>`,
		"fallback": "coolicons:square-number-0-bulk",
	});
}

export default Component;
