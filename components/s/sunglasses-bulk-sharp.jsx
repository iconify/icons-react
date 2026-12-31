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

.o211zybww {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 7h18a1 1 0 0 1 .992 1.124l-1 8A1 1 0 0 1 20 17h-5a1 1 0 0 1-.97-.757L12.719 11h-1.438L9.97 16.243A1 1 0 0 1 9 17H4a1 1 0 0 1-.992-.876l-1-8A.997.997 0 0 1 3 7");
}

.uu2y32hha {
  d: path("M11 7h10a1 1 0 0 1 .992 1.124l-1 8A1 1 0 0 1 20 17h-5a1 1 0 0 1-.97-.757L12.719 11h-1.438L9.97 16.243A1 1 0 0 1 9 17H4a1 1 0 0 1-.992-.876l-1-8A.997.997 0 0 1 3 7Zm-6.617 4l.5 4h3.336l1-4Zm15.234 0h-4.836l1 4h3.336Z");
}
</style><g class="cuyn6tgcc"><path class="o211zybww"/><path class="uu2y32hha"/></g>`,
		"fallback": "coolicons:sunglasses-bulk-sharp",
	});
}

export default Component;
