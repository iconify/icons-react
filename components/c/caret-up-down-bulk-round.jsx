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

.mhvfzub3l {
  d: path("M15 11H9a1.416 1.416 0 0 1-1-2.414L10.586 6a2 2 0 0 1 2.828 0L16 8.586A1.416 1.416 0 0 1 15 11m-4.586-2h3.172L12 7.414ZM9 13h6a1.416 1.416 0 0 1 1 2.414L13.414 18a2 2 0 0 1-2.828 0L8 15.414A1.416 1.416 0 0 1 9 13m4.586 2h-3.172L12 16.586Z");
}

.nzs57iqbo {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15 11H9a1.416 1.416 0 0 1-1-2.414L10.586 6a2 2 0 0 1 2.828 0L16 8.586A1.416 1.416 0 0 1 15 11m-6 2h6a1.416 1.416 0 0 1 1 2.414L13.414 18a2 2 0 0 1-2.828 0L8 15.414A1.416 1.416 0 0 1 9 13");
}
</style><g class="cuyn6tgcc"><path class="nzs57iqbo"/><path class="mhvfzub3l"/></g>`,
		"fallback": "coolicons:caret-up-down-bulk-round",
	});
}

export default Component;
