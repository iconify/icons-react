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
		"content": `<style>.h6ej3e4-t {
  fill: currentColor;
  d: path("m11.123 19.469l-.326.979a31 31 0 0 1-3.961-2.951c-1.233-1.096-2.376-2.315-3.271-3.706C2.645 12.359 2.001 10.72 2 9c0-.779.105-1.561.359-2.299c.666-1.928 2.249-3.191 4.267-3.443c1.528-.191 3.116.223 4.374 1.107v2.399l-1.894 3.789A1 1 0 0 0 9.4 11.8l3.423 2.568Zm1.706 1.208l2.12-6.361A1 1 0 0 0 14.6 13.2l-3.332-2.499l1.626-3.254A1 1 0 0 0 13 7V4.365c1.258-.884 2.846-1.298 4.374-1.107c2.018.252 3.601 1.515 4.267 3.443c.254.738.359 1.52.359 2.299c-.001 1.72-.645 3.359-1.565 4.791c-.895 1.391-2.038 2.61-3.271 3.706a29 29 0 0 1-3.203 2.46q-.557.373-1.132.72");
}
</style><path class="h6ej3e4-t"/>`,
		"fallback": "coolicons:heart-broken-fill-round",
	});
}

export default Component;
