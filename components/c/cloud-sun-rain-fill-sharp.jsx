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
		"content": `<style>.erikp8bof {
  fill: currentColor;
  d: path("M14 3a1 1 0 0 1 2 0v1a1 1 0 0 1-2 0Zm3.828 1.757l.708-.707a1 1 0 0 1 1.414 1.414l-.707.708c-.391.39-1.024.39-1.415 0a1 1 0 0 1 0-1.415m-4 1.481a3 3 0 0 1 3.366 4.808a1 1 0 1 1-1.463-1.364a1 1 0 0 0-1.122-1.603a1 1 0 1 1-.781-1.841M4.967 9.733A4.7 4.7 0 0 1 6.88 7.662a4.84 4.84 0 0 1 3.102-.568c2.138.322 3.657 1.935 3.959 4.057A3 3 0 0 1 13 17H5.667a3.668 3.668 0 0 1-.7-7.267M21 8a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2ZM7.894 19.447l-1 2a1 1 0 1 1-1.788-.894l1-2a1 1 0 1 1 1.788.894m4 0l-1 2a1 1 0 1 1-1.788-.894l1-2a1 1 0 1 1 1.788.894");
}
</style><path class="erikp8bof"/>`,
		"fallback": "coolicons:cloud-sun-rain-fill-sharp",
	});
}

export default Component;
