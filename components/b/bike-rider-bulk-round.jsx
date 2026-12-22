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

.m-u47ybnp {
  d: path("M14.158 3.221a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558m-8.713 7.611a1 1 0 0 1 .108-1.726l6-3a1 1 0 0 1 1.154.187L16.414 10H20a1 1 0 0 1 0 2h-4a1 1 0 0 1-.707-.293l-3.49-3.49l-3.815 1.907l4.567 3.044A1 1 0 0 1 13 14v4a1 1 0 0 1-2 0v-3.465ZM2 18a4 4 0 1 1 8 0a4 4 0 0 1-8 0m12 0a4 4 0 1 1 8 0a4 4 0 0 1-8 0m-6.157-.778a2 2 0 1 0-3.686 1.556a2 2 0 0 0 3.686-1.556m12 0a2 2 0 1 0-3.686 1.556a2 2 0 0 0 3.686-1.556");
}

.shxql6ikt {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2.315 16.443a4.001 4.001 0 0 1 7.37 3.114a4.001 4.001 0 0 1-7.37-3.114m12 0a4.001 4.001 0 0 1 7.37 3.114a4.001 4.001 0 0 1-7.37-3.114M5 18a1 1 0 1 0 2 0a1 1 0 0 0-2 0m12 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}
</style><g class="cuyn6tgcc"><path class="shxql6ikt"/><path class="m-u47ybnp"/></g>`,
		"fallback": "coolicons:bike-rider-bulk-round",
	});
}

export default Component;
