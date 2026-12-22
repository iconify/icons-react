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
		"content": `<style>.wh4gs2bbv {
  fill: currentColor;
  d: path("M8 10v-.987l-.001-.002c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L5.986 7a1 1 0 0 1 0-2l.003-.001c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375L8 2.986a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375L10 9.013V10h1a4.9 4.9 0 0 1 2.536.69a4.9 4.9 0 0 1 1.835 1.882a1 1 0 0 1 0 .971A3 3 0 0 0 15 15v4.651a1 1 0 0 1-.253.665A5 5 0 0 1 11 22H7a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5Zm0 5a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0Zm4 2v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0m7-2v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="wh4gs2bbv"/>`,
		"fallback": "coolicons:agent-warning-corner-fill-round",
	});
}

export default Component;
