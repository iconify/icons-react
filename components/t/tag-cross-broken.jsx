import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/q/qggch6d7j.css';
import '../../css/c/cfu2lu2-k.css';
import '../../css/j/j82ilebfh.css';
import '../../css/f/f6yct5byb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="qggch6d7j"/><path class="cfu2lu2-k"/><path class="j82ilebfh"/><path class="f6yct5byb"/></g>`,
		"fallback": "fmicon:tag-cross-broken",
	});
}

export default Component;
