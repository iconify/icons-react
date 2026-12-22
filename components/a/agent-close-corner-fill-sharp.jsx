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
		"content": `<style>.yu2vs1ymn {
  fill: currentColor;
  d: path("m12.014 7l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375L10 9.013V10h5a1 1 0 0 1 .762 1.647l-1.908 2.246l-.033.038A3.03 3.03 0 0 0 13 16.007v3.997c-.002.251.029.504.09.747A1 1 0 0 1 12.121 22H3a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h5v-.987l-.001-.002c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L5.986 7a1 1 0 0 1 0-2l.003-.001c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375L8 2.986a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2M7 15a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0Zm4 0a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0Zm5.707.293L18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}
</style><path class="yu2vs1ymn"/>`,
		"fallback": "coolicons:agent-close-corner-fill-sharp",
	});
}

export default Component;
