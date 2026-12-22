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
		"content": `<style>.vxh1451fb {
  fill: currentColor;
  d: path("M9 9a1.416 1.416 0 0 1 2.414-1L14 10.586a2 2 0 0 1 0 2.828L11.414 16A1.416 1.416 0 0 1 9 15Z");
}
</style><path class="vxh1451fb"/>`,
		"fallback": "coolicons:caret-right-fill-round",
	});
}

export default Component;
