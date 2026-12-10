import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.odmddeb3w {
  fill: currentColor;
  d: path("M11.5 7a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9m1.854 2.646a.5.5 0 0 0-.707 0L11.5 10.793l-1.146-1.147a.5.5 0 1 0-.708.707l1.147 1.147l-1.147 1.146a.5.5 0 1 0 .707.707l1.147-1.146l1.146 1.146a.5.5 0 1 0 .707-.707L12.208 11.5l1.146-1.146a.5.5 0 0 0 0-.708M5.75 8a.75.75 0 0 1 0 1.5H4.26a4.5 4.5 0 0 0 1.76 1.54q-.02.227-.02.46q.002.62.133 1.201A6 6 0 0 1 3.5 10.964v.786a.75.75 0 0 1-1.5 0v-3A.75.75 0 0 1 2.75 8zM8 1c1.793 0 3.4.788 4.5 2.034V2.25a.75.75 0 0 1 1.5 0v3a.75.75 0 0 1-.75.75h-3a.75.75 0 0 1 0-1.5h1.49A4.5 4.5 0 0 0 8 2.5a4.5 4.5 0 0 0-4.21 2.91c-.127.337-.433.59-.793.59c-.477 0-.843-.432-.693-.885A6 6 0 0 1 8 1");
}
</style><path class="odmddeb3w"/>`,
		"fallback": "fluent:arrow-sync-horizontal-dismiss-16-filled",
	});
}

export default Component;
