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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.m6cz6tb7c {
  d: path("M11.268 10.701L14.6 13.2a1 1 0 0 1 .349 1.116l-2 6a1.001 1.001 0 0 1-1.898-.632l1.772-5.316L9.4 11.8a1 1 0 0 1-.294-1.247l2-4a1 1 0 1 1 1.788.894Z");
}

.ox1bc9gwd {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 5.247a6.24 6.24 0 0 1 3.552-1.939c2.656-.469 5.187.78 6.089 3.393c.254.738.359 1.52.359 2.299c-.001 1.72-.645 3.359-1.565 4.791c-.895 1.391-2.038 2.61-3.271 3.706a29 29 0 0 1-3.203 2.46c-.482.321-.969.636-1.475.917a1 1 0 0 1-.972 0a22 22 0 0 1-1.475-.917a29 29 0 0 1-3.203-2.46c-1.233-1.096-2.376-2.315-3.271-3.706C2.645 12.359 2.001 10.72 2 9c0-.779.105-1.561.359-2.299c.902-2.613 3.433-3.862 6.089-3.393A6.24 6.24 0 0 1 12 5.247");
}
</style><g class="cuyn6tgcc"><path class="ox1bc9gwd"/><path class="m6cz6tb7c"/></g>`,
		"fallback": "coolicons:heart-broken-bulk-sharp",
	});
}

export default Component;
