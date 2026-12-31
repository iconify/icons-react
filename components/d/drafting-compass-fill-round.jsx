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
		"content": `<style>.a1bxq5b2d {
  fill: currentColor;
  d: path("m14.159 7.083l2.26 4.519a7.95 7.95 0 0 0 2.687-3.049a1 1 0 1 1 1.788.894a9.95 9.95 0 0 1-3.575 3.956l3.575 7.15a1 1 0 1 1-1.788.894l-3.575-7.149a9.97 9.97 0 0 1-7.062 0l-3.575 7.149a1 1 0 1 1-1.788-.894l3.575-7.15a10 10 0 0 1-1.713-1.371a9.9 9.9 0 0 1-1.862-2.585a.997.997 0 0 1 .447-1.341a.997.997 0 0 1 1.341.447a7.9 7.9 0 0 0 1.489 2.064q.55.552 1.198.985l2.26-4.519a3 3 0 1 1 4.318 0m-2.53.895l-2.26 4.52a7.98 7.98 0 0 0 5.262 0l-2.26-4.52a3.2 3.2 0 0 1-.742 0");
}
</style><path class="a1bxq5b2d"/>`,
		"fallback": "coolicons:drafting-compass-fill-round",
	});
}

export default Component;
