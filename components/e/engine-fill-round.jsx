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
		"content": `<style>.nb-pjxbsy {
  fill: currentColor;
  d: path("M13 3a1 1 0 0 1 0 2h-1v2h.382a2 2 0 0 1 1.789 1.106L15.618 11H17a2 2 0 0 1 2-2h.5a2.5 2.5 0 0 1 2.5 2.5v5a2.5 2.5 0 0 1-2.5 2.5H19a2 2 0 0 1-2-2h-2v2a2 2 0 0 1-2 2h-2.382a2 2 0 0 1-1.789-1.106L7.382 17H7a2 2 0 0 1-2-2v-1H4v1a1 1 0 0 1-2 0v-4a1 1 0 0 1 2 0v1h1v-.586A2 2 0 0 1 5.586 10L8 7.586A2 2 0 0 1 9.414 7H10V5H9a1 1 0 0 1 0-2Z");
}
</style><path class="nb-pjxbsy"/>`,
		"fallback": "coolicons:engine-fill-round",
	});
}

export default Component;
