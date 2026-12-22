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
		"content": `<style>.jbgdngefr {
  fill: currentColor;
  d: path("M6 3h12a4 4 0 0 1 0 8H6a4 4 0 0 1 0-8m1 5a1 1 0 1 0 0-2a1 1 0 0 0 0 2m6 8.019V20a1 1 0 0 1-1 1H6a4 4 0 0 1 0-8h6.53a1 1 0 0 1 .866 1.499c-.26.461-.397.98-.396 1.509Zm3.707-.726L18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414M8 17a1 1 0 1 0-2 0a1 1 0 0 0 2 0");
}
</style><path class="jbgdngefr"/>`,
		"fallback": "coolicons:server-close-corner-fill-round",
	});
}

export default Component;
