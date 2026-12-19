import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/j/j177pubnz.css';
import '../../css/n/n8ne26bfb.css';
import '../../css/w/wvw09ac4m.css';
import '../../css/f/f51t-95hr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="j177pubnz"/><path class="n8ne26bfb"/><path class="wvw09ac4m"/><path class="f51t-95hr"/></g>`,
		"fallback": "fmicon:binance-usd-busd",
	});
}

export default Component;
