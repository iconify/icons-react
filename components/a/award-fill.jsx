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
		"content": `<style>.nyngtknyw {
  fill: currentColor;
  d: path("m15.14 15.258l1.492 4.477a1.413 1.413 0 0 1-1.974 1.712L12 20.118l-2.658 1.329a1.415 1.415 0 0 1-1.974-1.712l1.492-4.477A7.003 7.003 0 0 1 12 2a7.002 7.002 0 0 1 3.14 13.258");
}
</style><path class="nyngtknyw"/>`,
		"fallback": "coolicons:award-fill",
	});
}

export default Component;
