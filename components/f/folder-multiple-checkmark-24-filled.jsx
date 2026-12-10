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
		"content": `<style>.putztqedd {
  fill: currentColor;
  d: path("M5.5 13a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m3.354 3.146a.5.5 0 0 0-.708 0L4.5 19.793l-1.646-1.646a.5.5 0 1 0-.708.707l2 2a.5.5 0 0 0 .708 0l4-4a.5.5 0 0 0 0-.707m11.64-7.638A3.25 3.25 0 0 1 22 11.25v4A5.75 5.75 0 0 1 16.25 21H11.5c.198-.474.341-.977.422-1.5h4.328a4.25 4.25 0 0 0 4.25-4.25v-6.5q0-.122-.008-.242M16.25 5.5a3.25 3.25 0 0 1 3.25 3.25v6.5a3.25 3.25 0 0 1-3.25 3.25H12a6.5 6.5 0 0 0-10-5.476V9.5h5.393a2.24 2.24 0 0 0 1.565-.635c.796-.776 2.53-2.477 3.368-3.365zM7.406 3c.572 0 1.126.217 1.543.618a61 61 0 0 1 1.583 1.576c-.86.871-1.998 1.99-2.62 2.597a.74.74 0 0 1-.52.209H2V6.25A3.25 3.25 0 0 1 5.25 3z");
}
</style><path class="putztqedd"/>`,
		"fallback": "fluent:folder-multiple-checkmark-24-filled",
	});
}

export default Component;
