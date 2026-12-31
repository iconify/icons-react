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

.hyrfh2cfy {
  d: path("M11 7h10a1 1 0 0 1 .992 1.124l-.69 5.519A3.827 3.827 0 0 1 17.5 17a4.2 4.2 0 0 1-4.076-3.183L12.719 11h-1.438l-.705 2.817A4.2 4.2 0 0 1 6.5 17c-.934 0-1.837-.34-2.536-.959a3.82 3.82 0 0 1-1.266-2.398l-.69-5.519A.997.997 0 0 1 3 7Zm-6.617 4l.299 2.395c.056.447.268.848.606 1.146S6.05 15 6.5 15c1.01 0 1.891-.688 2.136-1.668L9.219 11Zm15.234 0h-4.836l.583 2.332A2.2 2.2 0 0 0 17.5 15c.45 0 .875-.161 1.212-.459c.338-.298.55-.699.606-1.146Z");
}

.pdbwhcbqa {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 7h18a1 1 0 0 1 .992 1.124l-.69 5.519A3.827 3.827 0 0 1 17.5 17a4.2 4.2 0 0 1-4.076-3.183L12.719 11h-1.438l-.705 2.817A4.2 4.2 0 0 1 6.5 17c-.934 0-1.837-.34-2.536-.959a3.82 3.82 0 0 1-1.266-2.398l-.69-5.519A.997.997 0 0 1 3 7");
}
</style><g class="cuyn6tgcc"><path class="pdbwhcbqa"/><path class="hyrfh2cfy"/></g>`,
		"fallback": "coolicons:sunglasses-bulk-round",
	});
}

export default Component;
