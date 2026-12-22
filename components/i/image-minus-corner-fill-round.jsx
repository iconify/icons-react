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
		"content": `<style>.d1qf8nbgg {
  fill: currentColor;
  d: path("M22 13a1 1 0 0 1-1 1h-6c-.517 0-1.025.132-1.475.385c-.026-.042-.135.062-.437.018a.9.9 0 0 1-.382-.146a.03.03 0 0 0-.032.003l-1.967-1.967a3.83 3.83 0 0 0-5.414 0L2 15.586V7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5ZM11.158 7.221a2 2 0 1 0 3.684 1.558a2 2 0 0 0-3.684-1.558m-1.865 6.486l2.751 2.751a3.01 3.01 0 0 0 1.456 3.147a1 1 0 0 1 .5.866V21a1 1 0 0 1-1 1H7a5.01 5.01 0 0 1-4.846-3.763a1 1 0 0 0 .139-.116l4.414-4.414a1.83 1.83 0 0 1 2.586 0M15 16h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="d1qf8nbgg"/>`,
		"fallback": "coolicons:image-minus-corner-fill-round",
	});
}

export default Component;
