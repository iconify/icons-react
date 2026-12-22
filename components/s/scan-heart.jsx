import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/g_aycrbng.css';
import '../../css/w/ws-q3df1t.css';
import '../../css/v/vycaq5xzc.css';
import '../../css/u/ux7_wabaw.css';
import '../../css/w/w1l4yob1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="g_aycrbng"/><path class="ws-q3df1t"/><path class="vycaq5xzc"/><path class="ux7_wabaw"/><path class="w1l4yob1j"/></g>`,
		"fallback": "matita:scan-heart",
	});
}

export default Component;
