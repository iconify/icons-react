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
		"content": `<style>.nhvl3nbak {
  fill: currentColor;
  d: path("M5 2h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3m4 5v6a1.536 1.536 0 0 0 2.387 1.277l4.336-2.89a1.67 1.67 0 0 0 0-2.774l-4.336-2.89A1.536 1.536 0 0 0 9 7M6 20a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm8 0a1 1 0 0 1 0 2h-4a1 1 0 0 1 0-2Zm7 0a1 1 0 0 1 0 2h-3a1 1 0 0 1 0-2Z");
}
</style><path class="nhvl3nbak"/>`,
		"fallback": "coolicons:chapters-fill",
	});
}

export default Component;
