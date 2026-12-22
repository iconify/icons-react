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
		"content": `<style>.vvut18bwk {
  fill: currentColor;
  d: path("M10.707 3.293L12.414 5H17a5 5 0 0 1 5 5v2.121a1 1 0 0 1-1.249.969a3 3 0 0 0-.747-.09h-3.995A2.985 2.985 0 0 0 13 16.009V20a1 1 0 0 1-1 1H7a5 5 0 0 1-5-5V6a3 3 0 0 1 3-3h5c.265 0 .52.105.707.293m6 12L18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}
</style><path class="vvut18bwk"/>`,
		"fallback": "coolicons:folder-close-corner-fill-round",
	});
}

export default Component;
