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

.kj4oc-bst {
  d: path("M14.707 11.707A1 1 0 0 1 13 11V3a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-4.586ZM2.509 18.976a5.1 5.1 0 0 1 1.331-1.585c2.323-1.858 5.997-1.858 8.32 0a5.1 5.1 0 0 1 1.331 1.585c.335.622.509 1.318.509 2.024a1 1 0 0 1-2 0c0-.38-.097-.754-.277-1.089a3.1 3.1 0 0 0-.812-.958C10.095 18.3 9.034 18 8 18s-2.095.3-2.911.953a3.1 3.1 0 0 0-.812.958C4.097 20.246 4 20.62 4 21a1 1 0 0 1-2 0c0-.706.174-1.402.509-2.024");
}

.zdjahmdvu {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14.707 11.707A1 1 0 0 1 13 11V3a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-4.586ZM4 11a4 4 0 1 1 8 0a4 4 0 0 1-8 0m9 11H3a1 1 0 0 1-1-1c0-.706.174-1.402.509-2.024a5.1 5.1 0 0 1 1.331-1.585C5.009 16.456 6.513 16 8 16s2.991.456 4.16 1.391a5.1 5.1 0 0 1 1.331 1.585c.335.622.509 1.318.509 2.024a1 1 0 0 1-1 1");
}
</style><g class="cuyn6tgcc"><path class="zdjahmdvu"/><path class="kj4oc-bst"/></g>`,
		"fallback": "coolicons:user-chat-bulk-sharp",
	});
}

export default Component;
