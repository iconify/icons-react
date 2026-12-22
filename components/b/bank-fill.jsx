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
		"content": `<style>.rjs9j2eiv {
  fill: currentColor;
  d: path("M20 8H4a1.213 1.213 0 0 1-.492-2.32l7.274-3.233a3 3 0 0 1 2.436 0l7.274 3.233A1.212 1.212 0 0 1 20 8M7 17a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0Zm4 0a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0Zm4 0a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0Zm4 0a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0ZM3 20h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2");
}
</style><path class="rjs9j2eiv"/>`,
		"fallback": "coolicons:bank-fill",
	});
}

export default Component;
