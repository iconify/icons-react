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
		"content": `<style>.cph06xbcb {
  fill: currentColor;
  d: path("M5.5 13a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m3.354 3.146a.5.5 0 0 0-.708 0L4.5 19.793l-1.646-1.646a.5.5 0 1 0-.708.707l2 2a.5.5 0 0 0 .708 0l4-4a.5.5 0 0 0 0-.707m11.64-7.638A3.25 3.25 0 0 1 22 11.25v4A5.75 5.75 0 0 1 16.25 21H11.5c.198-.474.341-.977.422-1.5h4.328a4.25 4.25 0 0 0 4.25-4.25v-6.5q0-.122-.008-.242M7.405 3c.572 0 1.126.217 1.543.618A54 54 0 0 1 10.825 5.5h5.426A3.25 3.25 0 0 1 19.5 8.75v6.5a3.25 3.25 0 0 1-3.25 3.25H12a6.5 6.5 0 0 0-.176-1.5h4.426A1.75 1.75 0 0 0 18 15.25v-6.5A1.75 1.75 0 0 0 16.251 7h-5.426A54 54 0 0 1 8.95 8.882c-.417.4-.971.618-1.543.618H3.5v2.815a6.5 6.5 0 0 0-1.5.71V6.25A3.25 3.25 0 0 1 5.25 3zM5.25 4.5A1.75 1.75 0 0 0 3.5 6.25V8h3.906a.73.73 0 0 0 .504-.2a59 59 0 0 0 1.564-1.55A59 59 0 0 0 7.91 4.7a.73.73 0 0 0-.504-.2z");
}
</style><path class="cph06xbcb"/>`,
		"fallback": "fluent:folder-multiple-checkmark-24-regular",
	});
}

export default Component;
