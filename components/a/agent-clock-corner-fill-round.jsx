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
		"content": `<style>.x7zbqiiyo {
  fill: currentColor;
  d: path("m12.014 7l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375L10 9.013V10h1a4.9 4.9 0 0 1 2.693.787a1 1 0 0 1 .065 1.637a6.97 6.97 0 0 0-2.514 3.72a7 7 0 0 0-.24 2.233c.04.772.21 1.532.5 2.248A.998.998 0 0 1 10.577 22H7a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5h1v-.987l-.001-.002c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L5.986 7a1 1 0 0 1 0-2l.003-.001c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375L8 2.986a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2M13 18a5 5 0 1 1 10.001.001A5 5 0 0 1 13 18m-9-3v2a1 1 0 0 0 2 0v-2a1 1 0 0 0-2 0m5 3a1 1 0 0 0 1-1v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 .993 1Zm6 0a3 3 0 1 0 6 0a3 3 0 0 0-6 0m4-1a1 1 0 0 1 0 2h-1a1 1 0 0 1-1-1v-1a1 1 0 0 1 2 0");
}
</style><path class="x7zbqiiyo"/>`,
		"fallback": "coolicons:agent-clock-corner-fill-round",
	});
}

export default Component;
