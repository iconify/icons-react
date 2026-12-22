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
		"content": `<style>.l89ipcc8q {
  fill: currentColor;
  d: path("M12.414 5H17a5 5 0 0 1 5 5v6c.001.47-.065.938-.195 1.39l-4.098-4.097a3.83 3.83 0 0 0-5.414 0l-2 2a.414.414 0 0 1-.586 0l-1-1a2.414 2.414 0 0 0-3.414 0L2.195 17.39A5 5 0 0 1 2 16V6a3 3 0 0 1 3-3h5c.265 0 .52.105.707.293ZM6 10a2 2 0 1 0 3.999.001A2 2 0 0 0 6 10m14.817 9.231A4.98 4.98 0 0 1 17 21H7a4.98 4.98 0 0 1-3.817-1.769l3.524-3.524a.414.414 0 0 1 .586 0l1 1a2.414 2.414 0 0 0 3.414 0l2-2a1.83 1.83 0 0 1 2.586 0Z");
}
</style><path class="l89ipcc8q"/>`,
		"fallback": "coolicons:folder-image-fill-round",
	});
}

export default Component;
