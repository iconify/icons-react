import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/t8cxkfbkx.css';
import '../../css/u/u4q1k-bor.css';
import '../../css/h/heq0q4a3l.css';
import '../../css/w/wzmre3tqm.css';
import '../../css/l/l1wuspkcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="t8cxkfbkx"/><path class="u4q1k-bor"/><path class="heq0q4a3l"/><path class="wzmre3tqm"/><path class="l1wuspkcb"/></g>`,
		"fallback": "fmicon:sms-edit-broken",
	});
}

export default Component;
