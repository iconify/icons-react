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

.f8g64ubam {
  d: path("M4.999 2H19a3 3 0 0 1 3 3v10a3.004 3.004 0 0 1-3 3h-3a1 1 0 0 1 0-2h3a1 1 0 0 0 1-1V5c0-.268-.108-.525-.299-.713A.96.96 0 0 0 19 4H5a.997.997 0 0 0-1 1v1a1 1 0 0 1-2 0V5c0-.796.316-1.559.879-2.121A3 3 0 0 1 4.999 2m8.107 10.553l3-6a1 1 0 1 1 1.788.894l-3 6a1 1 0 1 1-1.788-.894M2 21c0-.706.174-1.402.509-2.024a5.1 5.1 0 0 1 1.331-1.585c2.323-1.858 5.997-1.858 8.32 0a5.1 5.1 0 0 1 1.331 1.585c.335.622.509 1.318.509 2.024a1 1 0 0 1-2 0c0-.38-.097-.754-.277-1.089a3.1 3.1 0 0 0-.812-.958C10.095 18.3 9.034 18 8 18s-2.095.3-2.911.953a3.1 3.1 0 0 0-.812.958C4.097 20.246 4 20.62 4 21a1 1 0 0 1-2 0");
}

.w6zimts6m {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 11a4 4 0 1 1 8 0a4 4 0 0 1-8 0m9 11H3a1 1 0 0 1-1-1c0-.706.174-1.402.509-2.024a5.1 5.1 0 0 1 1.331-1.585C5.009 16.456 6.513 16 8 16s2.991.456 4.16 1.391a5.1 5.1 0 0 1 1.331 1.585c.335.622.509 1.318.509 2.024a1 1 0 0 1-1 1");
}
</style><g class="cuyn6tgcc"><path class="w6zimts6m"/><path class="f8g64ubam"/></g>`,
		"fallback": "coolicons:chalkboard-user-bulk",
	});
}

export default Component;
