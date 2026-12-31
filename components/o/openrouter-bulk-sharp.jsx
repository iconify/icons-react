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

.jcsr_d2wl {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M18 5a4 4 0 0 1 4 4c0 .692-.216 1.358-.631 1.913c-.931 1.24-2.632 1.737-4.099 1.943l4.437 4.437A1 1 0 0 1 21 19H9A7 7 0 1 1 9 5ZM5 12a4 4 0 1 0 8 0a4 4 0 0 0-8 0");
}

.r_1ptrbpc {
  d: path("M18 5a4 4 0 0 1 4 4c0 .692-.216 1.358-.631 1.913c-.931 1.24-2.632 1.737-4.099 1.943l4.437 4.437A1 1 0 0 1 21 19H9a1 1 0 0 1 0-2h9.586l-4.293-4.293A1 1 0 0 1 15 11c.765 0 1.533-.044 2.288-.173c.785-.134 1.973-.438 2.481-1.115c.154-.206.231-.455.231-.712c0-.533-.207-1.039-.586-1.414A1.98 1.98 0 0 0 18 7H9a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="jcsr_d2wl"/><path class="r_1ptrbpc"/></g>`,
		"fallback": "coolicons:openrouter-bulk-sharp",
	});
}

export default Component;
