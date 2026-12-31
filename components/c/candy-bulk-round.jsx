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

.v4sa9kvhl {
  d: path("M14.823 3.784A1.535 1.535 0 0 1 17.414 3L21 6.586a1.535 1.535 0 0 1-.784 2.591l-4.02.804a1 1 0 0 1-.903-.274l-1-1a1 1 0 0 1-.274-.903Zm1.263 3.887l.243.243l2.643-.528l-2.358-2.358ZM9.177 20.216A1.535 1.535 0 0 1 6.586 21L3 17.414a1.535 1.535 0 0 1 .784-2.591l4.02-.804a1 1 0 0 1 .903.274l1 1a1 1 0 0 1 .274.903Zm-1.263-3.887l-.243-.243l-2.643.528l2.358 2.358Z");
}

.ykk4svbez {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m14.29 6.453l.533-2.669A1.535 1.535 0 0 1 17.414 3L21 6.586a1.535 1.535 0 0 1-.784 2.591l-2.669.533a6 6 0 0 1-7.837 7.837l-.533 2.669A1.535 1.535 0 0 1 6.586 21L3 17.414a1.535 1.535 0 0 1 .784-2.591l2.669-.533a6 6 0 0 1 7.837-7.837");
}
</style><g class="cuyn6tgcc"><path class="ykk4svbez"/><path class="v4sa9kvhl"/></g>`,
		"fallback": "coolicons:candy-bulk-round",
	});
}

export default Component;
