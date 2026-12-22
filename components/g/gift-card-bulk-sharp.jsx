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

.m2dtcxzwn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1");
}

.xibxqn6zl {
  d: path("M8.611 13.975A3.001 3.001 0 0 1 9 8c1.275 0 2.29.746 3 1.75C12.71 8.746 13.725 8 15 8a3 3 0 0 1 .389 5.975l.318.318a.999.999 0 1 1-1.414 1.414L12 13.414l-2.293 2.293a.999.999 0 1 1-1.414-1.414Zm4.603-2.336c.552.268 1.177.361 1.786.361a1 1 0 0 0 .707-.293A.997.997 0 0 0 15 10c-.453 0-.837.275-1.128.602a4.2 4.2 0 0 0-.658 1.037m-2.428 0a4.2 4.2 0 0 0-.658-1.037C9.837 10.275 9.453 10 9 10a.997.997 0 0 0-1 1a1 1 0 0 0 .293.707A1 1 0 0 0 9 12c.609 0 1.234-.093 1.786-.361");
}
</style><g class="cuyn6tgcc"><path class="m2dtcxzwn"/><path class="xibxqn6zl"/></g>`,
		"fallback": "coolicons:gift-card-bulk-sharp",
	});
}

export default Component;
