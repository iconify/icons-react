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
		"content": `<style>.frt69eb1k {
  fill: currentColor;
  d: path("M8 10v-.987l-.001-.002c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L5.986 7a1 1 0 0 1 0-2l.003-.001c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375L8 2.986a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375L10 9.013V10h3a2.97 2.97 0 0 1 1.828.621a1 1 0 0 1-.166 1.687c-.502.246-.922.63-1.213 1.107A2.96 2.96 0 0 0 13 15v6a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3Zm-1 5a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0Zm2 0v2a1 1 0 0 0 2 0v-2a1 1 0 0 0-2 0m8 6a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0Zm4 0a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0Z");
}
</style><path class="frt69eb1k"/>`,
		"fallback": "coolicons:agent-pause-corner-fill",
	});
}

export default Component;
