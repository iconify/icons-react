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
		"content": `<style>.kh1k8-aus {
  fill: currentColor;
  d: path("m12.014 7l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375L10 9.013V10h1c1.817 0 3.491.984 4.372 2.572a1 1 0 0 1 0 .971a3 3 0 0 0-.3.78a1 1 0 0 1-.748.749a2.96 2.96 0 0 0-1.392.748a3.003 3.003 0 0 0-.06 4.302a1 1 0 0 1-.416 1.662A5 5 0 0 1 11 22H7a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5h1v-.987l-.001-.002c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L5.986 7a1 1 0 0 1 0-2l.003-.001c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375L8 2.986a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2M6 17v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0m4 0v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0m9-2v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}
</style><path class="kh1k8-aus"/>`,
		"fallback": "coolicons:agent-plus-corner-fill-round",
	});
}

export default Component;
