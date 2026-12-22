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

.oxxrukbvt {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 15a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 22H9a5 5 0 0 1-5-5Z");
}

.tq9gybcsq {
  d: path("M8.989 4.999c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375L11 2.986a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375L13 9.013V11a1 1 0 0 1-2 0V9.013l-.001-.002c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L8.986 7a1 1 0 0 1 0-2ZM8 17v-2a1 1 0 0 1 2 0v2a1 1 0 0 1-2 0m8 0a1 1 0 0 1-2 0v-2a1 1 0 0 1 2 0ZM5 17H3a1 1 0 0 1 0-2h2a1 1 0 0 1 0 2m16-2a1 1 0 0 1 0 2h-2a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="oxxrukbvt"/><path class="tq9gybcsq"/></g>`,
		"fallback": "coolicons:agent-bulk-round",
	});
}

export default Component;
