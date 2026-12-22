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
		"content": `<style>.te1dscc4h {
  fill: currentColor;
  d: path("M11 2v20h-.72q-.42 0-.824-.115l-4.555-1.302A4 4 0 0 1 2 16.737V7.263a4 4 0 0 1 2.901-3.846l4.555-1.302Q9.86 2 10.28 2Zm2 20V2h.72q.42 0 .824.115l4.555 1.302A4 4 0 0 1 22 7.263v9.474a4 4 0 0 1-2.901 3.846l-4.555 1.302a3 3 0 0 1-.824.115ZM6.01 6H6a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2");
}
</style><path class="te1dscc4h"/>`,
		"fallback": "coolicons:mobile-foldable-fill-round",
	});
}

export default Component;
