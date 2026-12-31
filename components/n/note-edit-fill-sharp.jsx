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
		"content": `<style>.slhcjmbpq {
  fill: currentColor;
  d: path("m15 4.586l2.293-2.293a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414L19.414 9Zm-3.699.871L6.879 9.879A3 3 0 0 0 6 12v3a3 3 0 0 0 3 3h3c.796 0 1.559-.316 2.121-.879l5.172-5.171a1 1 0 0 1 1.707.707V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h7.343a1.002 1.002 0 0 1 .707 1.707ZM8 12c0-.265.105-.52.293-.707L13.586 6L18 10.414l-5.293 5.293A1 1 0 0 1 12 16H9a1 1 0 0 1-1-1Z");
}
</style><path class="slhcjmbpq"/>`,
		"fallback": "coolicons:note-edit-fill-sharp",
	});
}

export default Component;
