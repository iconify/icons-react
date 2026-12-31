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
		"content": `<style>.qwhb5ibkw {
  fill: currentColor;
  d: path("m2.707 2.293l19 19a.999.999 0 1 1-1.414 1.414L18.586 21H5a3 3 0 0 1-3-3V6c0-.448.099-.889.292-1.293l-.999-1a.999.999 0 1 1 1.414-1.414M21.923 18.68L6.243 3H10c.265 0 .52.105.707.293L12.414 5H19a3 3 0 0 1 3 3v10q0 .345-.077.68");
}
</style><path class="qwhb5ibkw"/>`,
		"fallback": "coolicons:folder-off-fill",
	});
}

export default Component;
