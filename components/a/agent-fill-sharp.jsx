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
		"content": `<style>.v0-tgwqxv {
  fill: currentColor;
  d: path("m15.014 7l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375L13 9.013V10h6a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2h-1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4H3a1 1 0 0 1 0-2h1v-4a1 1 0 0 1 1-1h6v-.987l-.001-.002c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L8.986 7a1 1 0 0 1 0-2l.003-.001c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375L11 2.986a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2M10 15a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0Zm6 0a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0Z");
}
</style><path class="v0-tgwqxv"/>`,
		"fallback": "coolicons:agent-fill-sharp",
	});
}

export default Component;
