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

.fjg0rxbet {
  d: path("M15 16h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}

.pof37-f1i {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3.196 21.981a1 1 0 0 1-1.177-1.177l.935-4.673a9.945 9.945 0 1 1 18.929-3.02a1 1 0 0 1-.994.889H15a3 3 0 0 0-2.493 1.323a3.004 3.004 0 0 0 .993 4.282a1 1 0 0 1 .5.866v.417a1 1 0 0 1-.888.994c-.95.107-1.91.077-2.851-.091a10 10 0 0 1-2.392-.745Z");
}
</style><g class="cuyn6tgcc"><path class="pof37-f1i"/><path class="fjg0rxbet"/></g>`,
		"fallback": "coolicons:chat-circle-minus-corner-bulk-sharp",
	});
}

export default Component;
