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

.hu-aszt4g {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 10a4 4 0 1 1 8 0a4 4 0 0 1-8 0m10 12H6a1 1 0 0 1-.923-1.385A7.49 7.49 0 0 1 12 16c1.482 0 2.928.437 4.16 1.26a7.5 7.5 0 0 1 2.763 3.355A1.002 1.002 0 0 1 18 22");
}

.melg_sxox {
  d: path("M2 5a3 3 0 0 1 3-3h1a1 1 0 0 1 0 2H5a.997.997 0 0 0-1 1v1a1 1 0 0 1-2 0Zm12-3a1 1 0 0 1 0 2h-4a1 1 0 0 1 0-2Zm5 0a3 3 0 0 1 3 3v1a1 1 0 0 1-2 0V5a1 1 0 0 0-1-1h-1a1 1 0 0 1 0-2ZM8.315 8.443a4.001 4.001 0 0 1 7.37 3.114a4.001 4.001 0 0 1-7.37-3.114m1.842 2.335a2 2 0 1 0 3.686-1.556a2 2 0 0 0-3.686 1.556M2 10a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0Zm18 4v-4a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0M6 22H5a3 3 0 0 1-3-3v-1a1 1 0 0 1 2 0v1a1 1 0 0 0 1 1h.366a7.5 7.5 0 0 1 13.268 0H19a1 1 0 0 0 1-1v-1a1 1 0 0 1 2 0v1a3 3 0 0 1-3 3h-1a1 1 0 0 1-.923-.615l-.001-.003a5.498 5.498 0 0 0-10.153.003A1 1 0 0 1 6 22m4-2h4a1 1 0 0 1 0 2h-4a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="hu-aszt4g"/><path class="melg_sxox"/></g>`,
		"fallback": "coolicons:square-dashed-user-bulk",
	});
}

export default Component;
