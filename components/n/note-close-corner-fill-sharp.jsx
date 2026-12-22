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
		"content": `<style>.vzsygbbky {
  fill: currentColor;
  d: path("M4 3h16a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-3.991A2.985 2.985 0 0 0 13 16.009V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1m12.707 12.293L18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}
</style><path class="vzsygbbky"/>`,
		"fallback": "coolicons:note-close-corner-fill-sharp",
	});
}

export default Component;
