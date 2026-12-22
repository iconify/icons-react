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
		"content": `<style>.axcz7lbmm {
  fill: currentColor;
  d: path("m13.707 2.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293M13 4v3a2 2 0 0 0 2 2h3Zm6 13.838l1.051-3.154a1 1 0 1 1 1.898.632l-2 6a1 1 0 0 1-1.898 0l-2-6A.999.999 0 0 1 17.2 14.02c.35.072.636.325.749.664Zm-14.617-.625a1 1 0 0 1 1.234 0l.397-2.377a.999.999 0 1 1 1.972.328l-1 6a.999.999 0 0 1-1.935.152L5 21.162l-.051.154a1 1 0 0 1-1.935-.152l-1-6a.999.999 0 1 1 1.972-.328ZM9 17a3 3 0 1 1 6 0v4a1 1 0 0 1-2 0v-1h-2v1a1 1 0 0 1-2 0Zm4 1v-1a1 1 0 0 0-2 0v1Z");
}
</style><path class="axcz7lbmm"/>`,
		"fallback": "coolicons:file-wav-fill-round",
	});
}

export default Component;
