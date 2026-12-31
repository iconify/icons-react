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

.f2bwggbaz {
  d: path("M6 2h11a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5h-1a1 1 0 0 1 0-2h1a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H6a2 2 0 0 0-2 2a1 1 0 0 1-2 0a4 4 0 0 1 .315-1.557c.2-.476.491-.908.857-1.271A3.97 3.97 0 0 1 6 2m7.106 10.553l3-6a1 1 0 1 1 1.788.894l-3 6a1 1 0 1 1-1.788-.894M2 21c0-.706.174-1.402.509-2.024a5.1 5.1 0 0 1 1.331-1.585c2.323-1.858 5.997-1.858 8.32 0a5.1 5.1 0 0 1 1.331 1.585c.335.622.509 1.318.509 2.024a1 1 0 0 1-2 0c0-.38-.097-.754-.277-1.089a3.1 3.1 0 0 0-.812-.958C10.095 18.3 9.034 18 8 18s-2.095.3-2.911.953a3.1 3.1 0 0 0-.812.958C4.097 20.246 4 20.62 4 21a1 1 0 0 1-2 0");
}

.w6zimts6m {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 11a4 4 0 1 1 8 0a4 4 0 0 1-8 0m9 11H3a1 1 0 0 1-1-1c0-.706.174-1.402.509-2.024a5.1 5.1 0 0 1 1.331-1.585C5.009 16.456 6.513 16 8 16s2.991.456 4.16 1.391a5.1 5.1 0 0 1 1.331 1.585c.335.622.509 1.318.509 2.024a1 1 0 0 1-1 1");
}
</style><g class="cuyn6tgcc"><path class="w6zimts6m"/><path class="f2bwggbaz"/></g>`,
		"fallback": "coolicons:chalkboard-user-bulk-round",
	});
}

export default Component;
