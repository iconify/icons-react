import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.urvc0kbub {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.292 32.75a8.39 8.39 0 0 1-8.397 8.397c-4.658 0-8.397-3.768-8.397-8.397s3.768-8.397 8.397-8.397c4.629-.03 8.397 3.739 8.397 8.397m20.21 0c0 4.658-3.768 8.397-8.397 8.397s-8.397-3.768-8.397-8.397s3.768-8.397 8.397-8.397s8.397 3.739 8.397 8.397m-10.09-17.5c0 4.629-3.768 8.397-8.397 8.397c-4.658 0-8.397-3.768-8.397-8.397s3.739-8.397 8.367-8.397c4.658 0 8.427 3.768 8.427 8.397");
}
</style><path class="urvc0kbub"/>`,
		"fallback": "arcticons:julia-lang",
	});
}

export default Component;
