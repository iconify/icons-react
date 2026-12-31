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
		"content": `<style>.vqrna7b6v {
  fill: currentColor;
  d: path("m2.707 2.293l19 19a.999.999 0 1 1-1.414 1.414L18.586 21H3a1 1 0 0 1-1-1V4.414l-.707-.707a.999.999 0 1 1 1.414-1.414M22 18.757L6.243 3H10c.265 0 .52.105.707.293L12.414 5H21a1 1 0 0 1 1 1Z");
}
</style><path class="vqrna7b6v"/>`,
		"fallback": "coolicons:folder-off-fill-sharp",
	});
}

export default Component;
