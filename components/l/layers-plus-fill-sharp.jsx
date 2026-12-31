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
		"content": `<style>.xljffwbgq {
  fill: currentColor;
  d: path("m7.553 5.106l4-2a1 1 0 0 1 .894 0l8 4a.998.998 0 0 1 0 1.788l-8 4a1 1 0 0 1-.894 0l-8-4a.998.998 0 0 1 0-1.788Zm4.894 10a1 1 0 1 1-.894 1.788l-8-4a1 1 0 1 1 .894-1.788ZM19 15v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0m-6.553 4.106a1 1 0 1 1-.894 1.788l-8-4a1 1 0 1 1 .894-1.788Z");
}
</style><path class="xljffwbgq"/>`,
		"fallback": "coolicons:layers-plus-fill-sharp",
	});
}

export default Component;
