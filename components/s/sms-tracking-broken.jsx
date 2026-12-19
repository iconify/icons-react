import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/f/fykko511d.css';
import '../../css/f/fs38wsb0r.css';
import '../../css/h/heq0q4a3l.css';
import '../../css/e/eu18ccb2h.css';
import '../../css/v/ves632b1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="fykko511d"/><path class="fs38wsb0r"/><path class="heq0q4a3l"/><path class="eu18ccb2h"/><path class="ves632b1k"/></g>`,
		"fallback": "fmicon:sms-tracking-broken",
	});
}

export default Component;
