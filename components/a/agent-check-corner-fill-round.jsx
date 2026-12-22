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
		"content": `<style>.gj0i_imnz {
  fill: currentColor;
  d: path("m12.014 7l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375L10 9.013V10h1c1.11 0 2.184.367 3.061 1.047a5 5 0 0 1 1.78 2.703a1 1 0 0 1-.939 1.25a2.99 2.99 0 0 0-2.695 1.892a3.01 3.01 0 0 0 .665 3.23a1 1 0 0 1-.416 1.662A5 5 0 0 1 11 22H7a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5h1v-.987l-.001-.002c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L5.986 7a1 1 0 0 1 0-2l.003-.001c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375L8 2.986a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2M4 17a1 1 0 0 0 2 0v-2a1 1 0 0 0-2 0Zm6 0v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0m5.707.293L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}
</style><path class="gj0i_imnz"/>`,
		"fallback": "coolicons:agent-check-corner-fill-round",
	});
}

export default Component;
