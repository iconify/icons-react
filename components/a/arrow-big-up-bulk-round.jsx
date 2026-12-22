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

.cz3a06saz {
  d: path("M11 21a3 3 0 0 1-3-3v-4a.997.997 0 0 0-1-1H6c-.898 0-1.928-.572-2.089-1.521a1.34 1.34 0 0 1 .382-1.186l6-6a2.414 2.414 0 0 1 3.414 0l6 6c.311.311.456.752.382 1.186C19.928 12.428 18.898 13 18 13h-1a.997.997 0 0 0-1 1v4a3 3 0 0 1-3 3Zm2-2a1 1 0 0 0 1-1v-4a3 3 0 0 1 3-3h.586l-5.293-5.293a.414.414 0 0 0-.586 0L6.414 11H7a3 3 0 0 1 3 3v4a1 1 0 0 0 1 1Z");
}

.eywefdc7i {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 21h-2a3 3 0 0 1-3-3v-4a.997.997 0 0 0-1-1H6c-.898 0-1.928-.572-2.089-1.521a1.34 1.34 0 0 1 .382-1.186l6-6a2.414 2.414 0 0 1 3.414 0l6 6c.311.311.456.752.382 1.186C19.928 12.428 18.898 13 18 13h-1a.997.997 0 0 0-1 1v4a3 3 0 0 1-3 3");
}
</style><g class="cuyn6tgcc"><path class="eywefdc7i"/><path class="cz3a06saz"/></g>`,
		"fallback": "coolicons:arrow-big-up-bulk-round",
	});
}

export default Component;
