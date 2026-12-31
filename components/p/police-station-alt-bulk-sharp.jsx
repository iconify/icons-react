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

.gd-4pggfu {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 3a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z");
}

.nr1eotbvz {
  d: path("M16 7.125v1.5c-.001 2.409-1.475 4.097-3.594 5.039a1 1 0 0 1-.812 0C9.475 12.722 8.001 11.034 8 8.625v-1.5a1 1 0 0 1 1-1c.884 0 1.706-.405 2.4-.925a1 1 0 0 1 1.2 0c.694.52 1.516.925 2.4.925a1 1 0 0 1 1 1M21 22H3a1 1 0 0 1 0-2h6v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3h6a1 1 0 0 1 0 2m-8-2v-2h-2v2Z");
}
</style><g class="cuyn6tgcc"><path class="gd-4pggfu"/><path class="nr1eotbvz"/></g>`,
		"fallback": "coolicons:police-station-alt-bulk-sharp",
	});
}

export default Component;
