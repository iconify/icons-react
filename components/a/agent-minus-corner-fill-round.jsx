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
		"content": `<style>.gnr_qqb5c {
  fill: currentColor;
  d: path("m12.014 7l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375L10 9.013V10h1a4.9 4.9 0 0 1 2.519.68a4.9 4.9 0 0 1 1.833 1.857a1.003 1.003 0 0 1-.742 1.484a3 3 0 0 0-1.662.784a2.94 2.94 0 0 0-.894 1.607a3 3 0 0 0 1.445 3.19a1.002 1.002 0 0 1-.003 1.735A4.97 4.97 0 0 1 11 22H7a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5h1v-.987l-.001-.002c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L5.986 7a1 1 0 0 1 0-2l.003-.001c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375L8 2.986a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2M4 17a1 1 0 0 0 2 0v-2a1 1 0 0 0-2 0Zm6-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0Zm5 1h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="gnr_qqb5c"/>`,
		"fallback": "coolicons:agent-minus-corner-fill-round",
	});
}

export default Component;
