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
		"content": `<style>.b2tegtvhr {
  d: path("m13.932 4.518l2.189 2.189A3 3 0 0 1 17 8.828V11a1 1 0 0 1-2 0V8.828a1 1 0 0 0-.293-.707l-2.189-2.189a2 2 0 1 1 1.414-1.414M17.764 16H6.236a1 1 0 0 1 0-2h11.528a1 1 0 0 1 0 2M18 22H6a1 1 0 0 1 0-2h12a1 1 0 0 1 0 2");
}

.cuyn6tgcc {
  fill: currentColor;
}

.nm9xm6bqf {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 10h14a2.235 2.235 0 0 1 2 3.236l-.553 1.106A3 3 0 0 1 17.764 16H16v5a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-5H6.236a3 3 0 0 1-2.683-1.658L3 13.236A2.234 2.234 0 0 1 5 10");
}
</style><g class="cuyn6tgcc"><path class="nm9xm6bqf"/><path class="b2tegtvhr"/></g>`,
		"fallback": "coolicons:lectern-bulk-round",
	});
}

export default Component;
