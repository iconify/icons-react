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
		"content": `<style>.d6ylq2bix {
  fill: currentColor;
  d: path("M8 10v-.987l-.001-.002c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L5.986 7a1 1 0 0 1 0-2l.003-.001c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375L8 2.986a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375L10 9.013V10h5a1 1 0 0 1 1 1v3a1 1 0 0 1-.999 1h-.006a3.001 3.001 0 0 0-2.12 5.125l.168.168A1 1 0 0 1 12.336 22H3a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1Zm-2 7v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0m4 0v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0m5.707.293L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}
</style><path class="d6ylq2bix"/>`,
		"fallback": "coolicons:agent-check-corner-fill-sharp",
	});
}

export default Component;
