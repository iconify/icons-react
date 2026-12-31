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
		"content": `<style>.qt_l6gbng {
  fill: currentColor;
  d: path("m7.553 5.106l4-2a1 1 0 0 1 .894 0l8 4a.998.998 0 0 1 0 1.788l-8 4a1 1 0 0 1-.894 0l-8-4a.998.998 0 0 1 0-1.788Zm4.894 10a1 1 0 1 1-.894 1.788l-8-4a1 1 0 1 1 .894-1.788Zm0 4a1 1 0 1 1-.894 1.788l-8-4a1 1 0 1 1 .894-1.788ZM15 17h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="qt_l6gbng"/>`,
		"fallback": "coolicons:layers-minus-fill-sharp",
	});
}

export default Component;
