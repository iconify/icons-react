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

.hfuvl0b4d {
  d: path("m5.986 5l.003-.001c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375L8 2.986a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375L10 9.013V11a1 1 0 0 1-2 0V9.013l-.001-.002c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L5.986 7a1 1 0 0 1 0-2M6 15v2a1 1 0 0 1-2 0v-2a1 1 0 0 1 2 0m4 0v2a1 1 0 0 1-2 0v-2a1 1 0 0 1 2 0m5 1h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}

.oi6iiccmx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5.989 4.999c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375L8 2.986a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375L10 9.014A1 1 0 0 1 9 10h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1a3.001 3.001 0 0 0-1.5 5.605a1 1 0 0 1 .5.866V21a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h6a1 1 0 0 1-1-.986l-.001-.003c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L5.986 7a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="oi6iiccmx"/><path class="hfuvl0b4d"/></g>`,
		"fallback": "coolicons:agent-minus-corner-bulk-sharp",
	});
}

export default Component;
