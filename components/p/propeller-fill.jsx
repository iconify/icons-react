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
		"content": `<style>.u14xqys0h {
  fill: currentColor;
  d: path("m14 10.962l.042.038l.287-.115a2 2 0 0 1 1.97.28l4.596 3.579a2 2 0 0 1 .503 2.578l-.565.978a2 2 0 0 1-2.732.732l-5.163-2.981l-.054.017l-.044.307a2 2 0 0 1-1.227 1.565l-5.398 2.191a2 2 0 0 1-2.484-.853l-.564-.978a2 2 0 0 1 .732-2.732l5.163-2.981l.012-.055l-.243-.192a2 2 0 0 1-.743-1.845l.802-5.77A2 2 0 0 1 10.871 3H12a2 2 0 0 1 2 2Zm-1 .506a1.996 1.996 0 0 0-2.732.732l-.001.002a2 2 0 0 0 .319 2.412c.64.64 1.63.77 2.414.319v-.001a2 2 0 0 0 .732-2.732l-.001-.002a2 2 0 0 0-.73-.73Z");
}
</style><path class="u14xqys0h"/>`,
		"fallback": "coolicons:propeller-fill",
	});
}

export default Component;
