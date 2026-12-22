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
		"content": `<style>.h-ue64b3l {
  fill: currentColor;
  d: path("M3 5h11a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m0 5h9a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m13.707 2.293L18 13.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 15l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 16.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 15l-1.293-1.293a.999.999 0 1 1 1.414-1.414M3 15h7a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2");
}
</style><path class="h-ue64b3l"/>`,
		"fallback": "coolicons:list-close-fill-sharp",
	});
}

export default Component;
