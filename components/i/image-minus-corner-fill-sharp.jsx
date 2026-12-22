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
		"content": `<style>.ybjankc9r {
  fill: currentColor;
  d: path("M22 13a1 1 0 0 1-1 1h-6c-.517 0-1.025.132-1.475.385c-.026-.042-.135.062-.437.018a.9.9 0 0 1-.382-.146a.03.03 0 0 0-.032.003l-3.967-3.967a1 1 0 0 0-1.414 0L2 15.586V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1ZM11.158 7.221a2 2 0 1 0 3.684 1.558a2 2 0 0 0-3.684-1.558M8 12.414l4.044 4.044a3.01 3.01 0 0 0 1.456 3.147a1 1 0 0 1 .5.866V21a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-2.676a1 1 0 0 0 .293-.203ZM15 16h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="ybjankc9r"/>`,
		"fallback": "coolicons:image-minus-corner-fill-sharp",
	});
}

export default Component;
