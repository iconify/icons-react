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
		"content": `<style>.wvfrqcb9b {
  fill: currentColor;
  d: path("m8 9.013l-.001-.002c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L5.986 7a1 1 0 0 1 0-2l.003-.001c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375L8 2.986a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375L10 9.013V10h1a5 5 0 0 1 2.051.437a5 5 0 0 1 1.695 1.242a1 1 0 0 1-.004 1.336l-.619.619l-2.249 2.242A3 3 0 0 0 11 18v3a1 1 0 0 1-1 1H7a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5h1ZM13 18c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1Zm-9-1a1 1 0 0 0 2 0v-2a1 1 0 0 0-2 0Zm6 0v-2.009A1 1 0 0 0 8 15v2a1 1 0 0 0 2 0");
}
</style><path class="wvfrqcb9b"/>`,
		"fallback": "coolicons:agent-edit-corner-fill-round",
	});
}

export default Component;
