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
		"content": `<style>.colkizpdn {
  fill: currentColor;
  d: path("m8 9.013l-.001-.002c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L5.986 7a1 1 0 0 1 0-2l.003-.001c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375L8 2.986a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375L10 9.013V10h3a2.95 2.95 0 0 1 1.311.301c.41.198.769.487 1.048.846a1 1 0 0 1-.08 1.324l-3.404 3.404A3 3 0 0 0 11 18v3a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3h3ZM13 18c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1Zm-9-3v2a1 1 0 0 0 2 0v-2a1 1 0 0 0-2 0m6 2v-2.009A1 1 0 0 0 8 15v2a1 1 0 0 0 2 0");
}
</style><path class="colkizpdn"/>`,
		"fallback": "coolicons:agent-edit-corner-fill",
	});
}

export default Component;
