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

.cv3sk9b7c {
  d: path("M3 8h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m8 6a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Zm6 4.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414Z");
}

.uajw6l8ty {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 4h14a3 3 0 0 1 3 3v5a1 1 0 0 1-1 1q-.222-.002-.441.028l-.007.001a3 3 0 0 0-1.677.846l-1.293 1.293a1 1 0 0 1-1.175.177a3 3 0 0 0-3.269.296a2.94 2.94 0 0 0-.985 1.399a2.95 2.95 0 0 0-.063 1.71a.997.997 0 0 1-.968 1.25H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3");
}
</style><g class="cuyn6tgcc"><path class="uajw6l8ty"/><path class="cv3sk9b7c"/></g>`,
		"fallback": "coolicons:credit-card-check-corner-bulk",
	});
}

export default Component;
