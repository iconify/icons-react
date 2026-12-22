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

.uzfgtq6-w {
  d: path("m12 5.586l.293-.293a5.243 5.243 0 0 1 7.414 7.414l-6 6a2.414 2.414 0 0 1-3.414 0l-6-6a5.243 5.243 0 0 1 7.414-7.414Zm-1.707 1.121a3.243 3.243 0 0 0-4.586 4.586l6 6a.414.414 0 0 0 .586 0l6-6a3.243 3.243 0 0 0-4.586-4.586l-1 1a1 1 0 0 1-1.414 0Z");
}

.z924mpbyw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12 5.586l.293-.293a5.243 5.243 0 0 1 7.414 7.414l-6 6a2.414 2.414 0 0 1-3.414 0l-6-6a5.243 5.243 0 0 1 7.414-7.414Z");
}
</style><g class="cuyn6tgcc"><path class="z924mpbyw"/><path class="uzfgtq6-w"/></g>`,
		"fallback": "coolicons:heart-alt-bulk",
	});
}

export default Component;
