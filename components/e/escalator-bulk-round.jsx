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
		"content": `<style>.alwop0bij {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 5a3 3 0 1 1 6 0a3 3 0 0 1-6 0m7.293 7.293l4.414-4.414A3 3 0 0 1 17.828 7H19a3 3 0 0 1 3 3v1a2 2 0 0 1-2 2h-.172a1 1 0 0 0-.707.293l-7.828 7.828A3 3 0 0 1 9.172 22H5a3 3 0 1 1 0-6h2.172a1 1 0 0 0 .707-.293Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.f-lgbrtmz {
  d: path("M4 5a3 3 0 1 1 6 0a3 3 0 0 1-6 0m2 5a1 1 0 0 1 2 0v3a1 1 0 0 1-2 0Z");
}
</style><g class="cuyn6tgcc"><path class="alwop0bij"/><path class="f-lgbrtmz"/></g>`,
		"fallback": "coolicons:escalator-bulk-round",
	});
}

export default Component;
