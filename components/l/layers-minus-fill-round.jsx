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
		"content": `<style>.otc7olb5z {
  fill: currentColor;
  d: path("m7.553 5.106l4-2a1 1 0 0 1 .894 0l6 3a2.116 2.116 0 0 1 0 3.788l-6 3a1 1 0 0 1-.894 0l-6-3a2.116 2.116 0 0 1 0-3.788Zm4.894 10a1 1 0 1 1-.894 1.788l-8-4a1 1 0 1 1 .894-1.788Zm0 4a1 1 0 1 1-.894 1.788l-8-4a1 1 0 1 1 .894-1.788ZM15 17h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="otc7olb5z"/>`,
		"fallback": "coolicons:layers-minus-fill-round",
	});
}

export default Component;
