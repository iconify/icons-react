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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.ijq9zkz4o {
  d: path("M4 7h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2m13.293 14.707l-3-3a1 1 0 0 1 1.414-1.414L17 18.586V15a1 1 0 0 1 2 0v3.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0");
}

.prsenicws {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m3.106 7.553l1-2C4.649 4.469 5.658 3.001 7 3h10c1.341.001 2.351 1.468 2.894 2.552l1 2.001c.07.139.106.292.106.447v3.529a1 1 0 0 1-1.499.867A3 3 0 0 0 18 12h-.018c-.79 0-1.548.314-2.106.874l-3.001 3.001a3.01 3.01 0 0 0-.479 3.626A1 1 0 0 1 11.529 21H6a3 3 0 0 1-3-3V8c0-.155.036-.308.106-.447");
}
</style><g class="cuyn6tgcc"><path class="prsenicws"/><path class="ijq9zkz4o"/></g>`,
		"fallback": "coolicons:package-download-corner-bulk",
	});
}

export default Component;
