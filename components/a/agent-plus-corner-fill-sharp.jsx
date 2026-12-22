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
		"content": `<style>.w5uaqib7x {
  fill: currentColor;
  d: path("m12.014 7l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375L10 9.013V10h5a1 1 0 0 1 .964 1.265l-.64 2.329a1 1 0 0 1-.055.151a3 3 0 0 0-.196.577a1 1 0 0 1-.75.75a3.007 3.007 0 0 0-1.311 5.181A1.002 1.002 0 0 1 12.347 22H3a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h5v-.987l-.001-.002c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L5.986 7a1 1 0 0 1 0-2l.003-.001c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375L8 2.986a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2M6 17v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0m4 0v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0m9-2v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}
</style><path class="w5uaqib7x"/>`,
		"fallback": "coolicons:agent-plus-corner-fill-sharp",
	});
}

export default Component;
