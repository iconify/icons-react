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
		"content": `<style>.sgb8ufb1m {
  fill: currentColor;
  d: path("M5.5 13a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11M8.846 2.095c1.008-.322 2.086.199 2.518 1.217l.86 2.028c.374.883.167 1.922-.514 2.568L9.815 9.706q.177 1.614 1.085 3.178a8.7 8.7 0 0 0 2.27 2.593l2.276-.758c.863-.288 1.802.043 2.331.82l1.233 1.81c.615.904.504 2.15-.26 2.917l-.817.82c-.814.817-1.977 1.114-3.052.778q-1.589-.496-3.07-1.806a6.5 6.5 0 0 0-5.23-7.967q-1.676-4.139-.96-7.248C5.883 3.695 6.7 2.78 7.768 2.439zm.008 15.051a.5.5 0 0 0-.708 0L5.5 19.793l-2.646-2.646a.5.5 0 0 0-.708.707l3 3a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0 0-.707");
}
</style><path class="sgb8ufb1m"/>`,
		"fallback": "fluent:call-chevron-down-circle-24-filled",
	});
}

export default Component;
