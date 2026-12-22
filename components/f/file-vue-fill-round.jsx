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
		"content": `<style>.nlf1-jbpw {
  fill: currentColor;
  d: path("m13.707 2.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293M13 4v3a2 2 0 0 0 2 2h3ZM5 17.838l1.051-3.154a1.001 1.001 0 0 1 1.898.632l-2 6a1 1 0 0 1-1.898 0l-2-6A.999.999 0 0 1 3.2 14.02c.35.072.636.325.749.664ZM11 19a1 1 0 0 0 2 0v-4a1 1 0 0 1 2 0v4a3 3 0 1 1-6 0v-4a1 1 0 0 1 2 0Zm7-3v1h2a1 1 0 0 1 0 2h-2v1h3a1 1 0 0 1 0 2h-4a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h4a1 1 0 0 1 0 2Z");
}
</style><path class="nlf1-jbpw"/>`,
		"fallback": "coolicons:file-vue-fill-round",
	});
}

export default Component;
