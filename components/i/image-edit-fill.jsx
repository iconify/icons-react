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
		"content": `<style>.a_pnk5bqg {
  fill: currentColor;
  d: path("m17.414 22l-8.707-8.707a2.414 2.414 0 0 0-3.414 0L2 16.586V5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3ZM11 11a1 1 0 0 0 1 1h2c.265 0 .52-.105.707-.293L18 8.414a2 2 0 0 0 0-2.828L17.414 5a2 2 0 0 0-2.828 0l-3.293 3.293A1 1 0 0 0 11 9Zm-8 7.414l3.707-3.707a.414.414 0 0 1 .586 0L14.586 22H5a3 3 0 0 1-2.975-2.611Z");
}
</style><path class="a_pnk5bqg"/>`,
		"fallback": "coolicons:image-edit-fill",
	});
}

export default Component;
