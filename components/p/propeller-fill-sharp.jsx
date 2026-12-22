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
		"content": `<style>.tjir0ccxk {
  fill: currentColor;
  d: path("m14 10.962l.042.038l.82-.327a1 1 0 0 1 .984.14l5.736 4.466a1 1 0 0 1 .251 1.289l-1.5 2.598a1 1 0 0 1-1.366.366l-6.029-3.481l-.054.017l-.126.874a1 1 0 0 1-.614.783l-6.735 2.734a1 1 0 0 1-1.242-.427l-1.5-2.598a1 1 0 0 1 .366-1.366l6.029-3.481l.012-.055l-.693-.547a1 1 0 0 1-.371-.923l1-7.2A1 1 0 0 1 10 3h3a1 1 0 0 1 1 1Zm-1 .506a1.996 1.996 0 0 0-2.732.732l-.001.002a2 2 0 0 0 .319 2.412c.64.64 1.63.77 2.414.319v-.001a2 2 0 0 0 .732-2.732l-.001-.002a2 2 0 0 0-.73-.73Z");
}
</style><path class="tjir0ccxk"/>`,
		"fallback": "coolicons:propeller-fill-sharp",
	});
}

export default Component;
