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
		"content": `<style>.yvmg1eb9j {
  fill: currentColor;
  d: path("m7.708 6.293l2.26 2.261a4.01 4.01 0 0 1 4.064 0l2.26-2.261a3 3 0 1 1 1.415 1.415l-2.261 2.26a4.01 4.01 0 0 1 0 4.064l2.261 2.26a3 3 0 1 1-1.415 1.415l-2.26-2.261a4.01 4.01 0 0 1-4.064 0l-2.26 2.261a3 3 0 1 1-1.415-1.415l2.261-2.26a4.01 4.01 0 0 1 0-4.064l-2.261-2.26a3 3 0 1 1 1.415-1.415");
}
</style><path class="yvmg1eb9j"/>`,
		"fallback": "coolicons:network-hub-fill-sharp",
	});
}

export default Component;
