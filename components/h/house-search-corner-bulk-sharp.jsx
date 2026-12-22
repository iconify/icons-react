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

.fkaciwbhb {
  d: path("M19.907 21.321a3.83 3.83 0 1 1 1.414-1.414l1.386 1.386a.999.999 0 1 1-1.414 1.414Zm-.614-2.028a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}

.ollrh7bkj {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.659 2.247l8 7a1.003 1.003 0 0 1-.272 1.675l-2.927 1.229a1 1 0 0 1-.252.069a5.76 5.76 0 0 0-2.544.992a5.83 5.83 0 0 0-1.906 7.349A1 1 0 0 1 11.859 22H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0");
}
</style><g class="cuyn6tgcc"><path class="ollrh7bkj"/><path class="fkaciwbhb"/></g>`,
		"fallback": "coolicons:house-search-corner-bulk-sharp",
	});
}

export default Component;
