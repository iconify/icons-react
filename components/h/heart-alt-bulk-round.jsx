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
		"content": `<style>.c8ga06b4m {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12 5.586l.293-.293a5.243 5.243 0 0 1 7.414 7.414l-4 4a5.243 5.243 0 0 1-7.414 0l-4-4a5.243 5.243 0 0 1 7.414-7.414Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.z98mobicn {
  d: path("m12 5.586l.293-.293a5.243 5.243 0 0 1 7.414 7.414l-4 4a5.243 5.243 0 0 1-7.414 0l-4-4a5.243 5.243 0 0 1 7.414-7.414Zm-1.707 1.121a3.243 3.243 0 0 0-4.586 4.586l4 4a3.243 3.243 0 0 0 4.586 0l4-4a3.243 3.243 0 0 0-4.586-4.586l-1 1a1 1 0 0 1-1.414 0Z");
}
</style><g class="cuyn6tgcc"><path class="c8ga06b4m"/><path class="z98mobicn"/></g>`,
		"fallback": "coolicons:heart-alt-bulk-round",
	});
}

export default Component;
