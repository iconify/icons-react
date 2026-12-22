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
		"content": `<style>.fzwscgy5v {
  fill: currentColor;
  d: path("M20 8h-2v8a2 2 0 0 1 2 2v2h1a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2h1v-2a2 2 0 0 1 2-2V8H4a1.213 1.213 0 0 1-.492-2.32l7.274-3.233a3 3 0 0 1 2.436 0l7.274 3.233A1.212 1.212 0 0 1 20 8m-9 0H8v8h3Zm2 0v8h3V8Z");
}
</style><path class="fzwscgy5v"/>`,
		"fallback": "coolicons:courthouse-fill",
	});
}

export default Component;
