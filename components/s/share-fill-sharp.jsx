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
		"content": `<style>.oitlujzzb {
  fill: currentColor;
  d: path("M11 13V5.414L9.707 6.707a.999.999 0 1 1-1.414-1.414l3-3a1 1 0 0 1 1.414 0l3 3a.999.999 0 1 1-1.414 1.414L13 5.414V13a1 1 0 0 1-2 0M9 9v4a3 3 0 1 0 6 0V9h5a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1Z");
}
</style><path class="oitlujzzb"/>`,
		"fallback": "coolicons:share-fill-sharp",
	});
}

export default Component;
