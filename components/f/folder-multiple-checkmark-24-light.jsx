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
		"content": `<style>.elq62bj-u {
  fill: currentColor;
  d: path("M5.5 13a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m3.354 3.146a.5.5 0 0 0-.708 0L4.5 19.793l-1.646-1.646a.5.5 0 1 0-.708.707l2 2a.5.5 0 0 0 .708 0l4-4a.5.5 0 0 0 0-.707M21 8.59c.63.894 1 1.984 1 3.161v3.5A5.75 5.75 0 0 1 16.25 21h-4.749q.201-.482.323-1h4.426A4.75 4.75 0 0 0 21 15.25zM7.42 3c.6 0 1.176.24 1.599.665L10.838 5.5h5.412a3.25 3.25 0 0 1 3.25 3.25v6.5a3.25 3.25 0 0 1-3.25 3.25H12q-.001-.51-.077-1h4.327a2.25 2.25 0 0 0 2.25-2.25v-6.5a2.25 2.25 0 0 0-2.25-2.25h-4.895L8.89 8.926a2 2 0 0 1-1.403.574H3v2.998q-.526.221-1 .526V6.25A3.25 3.25 0 0 1 5.25 3zM5.25 4A2.25 2.25 0 0 0 3 6.25V8.5h4.486a1 1 0 0 0 .702-.287l1.992-1.961l-.052-.048l-1.82-1.834A1.25 1.25 0 0 0 7.422 4z");
}
</style><path class="elq62bj-u"/>`,
		"fallback": "fluent:folder-multiple-checkmark-24-light",
	});
}

export default Component;
