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
		"content": `<style>.ct7qvraka {
  fill: currentColor;
  d: path("M12.707 22.707a1 1 0 0 1-1.414 0l-10-10a1 1 0 0 1 0-1.414l10-10a1 1 0 0 1 1.414 0l10 10a1 1 0 0 1 0 1.414ZM20.586 12L12 3.414L3.414 12L12 20.586ZM11 12V7a1.002 1.002 0 0 1 1.707-.707l5 5A1 1 0 0 1 17 13h-5a1 1 0 0 1-1-1");
}
</style><path class="ct7qvraka"/>`,
		"fallback": "coolicons:diamond-progress-quarter-fill-sharp",
	});
}

export default Component;
