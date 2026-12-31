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
		"content": `<style>.xnfgnvbkk {
  fill: currentColor;
  d: path("M21.901 7H2.099A5.01 5.01 0 0 1 7 3h10a5.01 5.01 0 0 1 4.901 4M2 9h20v3a1 1 0 0 1-1 1h-.002q-.22-.002-.439.028l-.007.001a3 3 0 0 0-1.677.846l-1.293 1.293a1 1 0 0 1-1.175.177a3.005 3.005 0 0 0-4.01 4.156A1 1 0 0 1 11.53 21H7a5 5 0 0 1-5-5Zm13.707 8.293L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}
</style><path class="xnfgnvbkk"/>`,
		"fallback": "coolicons:window-check-corner-fill-round",
	});
}

export default Component;
