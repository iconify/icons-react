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
		"content": `<style>.he1gtbckj {
  fill: currentColor;
  d: path("m15.014 7l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375L13 9.013V10h2a5 5 0 0 1 5 5h1a1 1 0 0 1 0 2h-1a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 22H9a5 5 0 0 1-5-5H3a1 1 0 0 1 0-2h1a5 5 0 0 1 5-5h2v-.987l-.001-.002c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L8.986 7a1 1 0 0 1 0-2l.003-.001c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375L11 2.986a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2M10 15a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0Zm6 0a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0Z");
}
</style><path class="he1gtbckj"/>`,
		"fallback": "coolicons:agent-fill-round",
	});
}

export default Component;
