import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/m/m1s_nzbgw.css';
import '../../css/l/lv8847b2q.css';
import '../../css/w/wfnff9_mx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><g class="n52mgrb1s"><path class="m1s_nzbgw"/><path class="lv8847b2q"/></g><path class="wfnff9_mx"/></g>`,
		"fallback": "fmicon:login-twotone",
	});
}

export default Component;
