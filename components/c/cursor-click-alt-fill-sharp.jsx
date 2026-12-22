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
		"content": `<style>.vq6rmse5f {
  fill: currentColor;
  d: path("M10 3a1 1 0 0 1 2 0v3a1 1 0 0 1-2 0ZM4.293 5.707a.999.999 0 1 1 1.414-1.414l2 2a.999.999 0 1 1-1.414 1.414Zm12-1.414a.999.999 0 1 1 1.414 1.414l-2 2a.999.999 0 1 1-1.414-1.414ZM3 12a1 1 0 0 1 0-2h3a1 1 0 0 1 0 2Zm8.316-1.949l9 3a1 1 0 0 1 .131 1.843l-.759.38l2.019 2.019a1 1 0 0 1 0 1.414l-3 3a1 1 0 0 1-1.414 0l-2.019-2.019l-.38.759a1 1 0 0 1-1.843-.131l-3-9a1.001 1.001 0 0 1 1.265-1.265m-5.609 7.656a.999.999 0 1 1-1.414-1.414l2-2a.999.999 0 1 1 1.414 1.414Z");
}
</style><path class="vq6rmse5f"/>`,
		"fallback": "coolicons:cursor-click-alt-fill-sharp",
	});
}

export default Component;
