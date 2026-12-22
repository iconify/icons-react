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
		"content": `<style>.cs1u8lbnb {
  d: path("M7 9a3 3 0 1 1 6 0a3 3 0 0 1-6 0m2 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m7.707 6.293L18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}

.cuyn6tgcc {
  fill: currentColor;
}

.la8a2kbnh {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M16.788 13h-.769A2.993 2.993 0 0 0 13 16.019v1.008c0 .156-.037.31-.107.45l-2 3.973a1.002 1.002 0 0 1-1.448.382a20 20 0 0 1-2.482-1.956C4.192 17.322 2.001 13.878 2 10a7.9 7.9 0 0 1 .629-3.114a8.02 8.02 0 0 1 4.257-4.257a8.004 8.004 0 0 1 10.485 4.257c.724 1.713.776 3.522.395 5.321a1 1 0 0 1-.978.793");
}
</style><g class="cuyn6tgcc"><path class="la8a2kbnh"/><path class="cs1u8lbnb"/></g>`,
		"fallback": "coolicons:map-pin-close-corner-bulk-round",
	});
}

export default Component;
