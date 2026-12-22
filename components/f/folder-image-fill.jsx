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
		"content": `<style>.pwpk7cc6c {
  fill: currentColor;
  d: path("M12.414 5H19a3 3 0 0 1 3 3v9.586l-5.293-5.293a2.414 2.414 0 0 0-3.414 0l-3 3a.414.414 0 0 1-.586 0l-1-1a2.414 2.414 0 0 0-3.414 0L2 17.586V6a3 3 0 0 1 3-3h5c.265 0 .52.105.707.293ZM6 10a2 2 0 1 0 3.999.001A2 2 0 0 0 6 10m15.394 9.809A3 3 0 0 1 19 21H5a3 3 0 0 1-2.394-1.191l4.101-4.102a.414.414 0 0 1 .586 0l1 1a2.414 2.414 0 0 0 3.414 0l3-3a.414.414 0 0 1 .586 0Z");
}
</style><path class="pwpk7cc6c"/>`,
		"fallback": "coolicons:folder-image-fill",
	});
}

export default Component;
