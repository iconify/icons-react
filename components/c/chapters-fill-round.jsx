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
		"content": `<style>.h9b2nqbeb {
  fill: currentColor;
  d: path("M7 2h10a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m2 5v6a1.536 1.536 0 0 0 2.387 1.277l4.336-2.89a1.67 1.67 0 0 0 0-2.774l-4.336-2.89A1.536 1.536 0 0 0 9 7M6 20a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm8 0a1 1 0 0 1 0 2h-4a1 1 0 0 1 0-2Zm7 0a1 1 0 0 1 0 2h-3a1 1 0 0 1 0-2Z");
}
</style><path class="h9b2nqbeb"/>`,
		"fallback": "coolicons:chapters-fill-round",
	});
}

export default Component;
