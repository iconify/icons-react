import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/b/bavh3vbfh.css';
import '../../css/t/tskabgbps.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="bavh3vbfh"/><path class="tskabgbps"/></g>`,
		"fallback": "fmicon:tag-broken",
	});
}

export default Component;
