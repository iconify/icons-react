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
		"content": `<style>.cweyml40a {
  fill: currentColor;
  d: path("M5 2h8c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1m8 2v5h5Zm6 13.838l1.051-3.154a1 1 0 1 1 1.898.632l-2 6a1 1 0 0 1-1.898 0l-2-6A.999.999 0 0 1 17.2 14.02c.35.072.636.325.749.664ZM4 16v1h2a1 1 0 0 1 0 2H4v1h3a1 1 0 0 1 0 2H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h4a1 1 0 0 1 0 2Zm5-1a1 1 0 0 1 1.832-.555L13 17.697V15a1 1 0 0 1 2 0v6a1 1 0 0 1-1.832.555L11 18.303V21a1 1 0 0 1-2 0Z");
}
</style><path class="cweyml40a"/>`,
		"fallback": "coolicons:file-env-fill-sharp",
	});
}

export default Component;
