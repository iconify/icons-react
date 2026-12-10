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
		"content": `<style>.bxxuvrxel {
  fill: currentColor;
  d: path("M17.5 12a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m0 1.999a.5.5 0 0 0-.5.5V17h-2.505a.5.5 0 0 0 0 1h2.506v2.504a.5.5 0 0 0 1 0V18h2.496a.5.5 0 0 0 0-1H18v-2.501a.5.5 0 0 0-.5-.5M14.25 3a2.25 2.25 0 0 1 2.25 2.25v5.826a6.5 6.5 0 0 0-1 .239V9h-7v5h3.524q-.305.475-.525 1H8.5v3.75c0 .69.56 1.25 1.25 1.25h1.749q.22.526.525 1H9.75a2.25 2.25 0 0 1-2.25-2.25V5.25A2.25 2.25 0 0 1 9.75 3zm-4.5 1c-.69 0-1.25.56-1.25 1.25V8h7V5.25c0-.69-.56-1.25-1.25-1.25z");
}
</style><path class="bxxuvrxel"/>`,
		"fallback": "fluent:table-column-add-24-light",
	});
}

export default Component;
