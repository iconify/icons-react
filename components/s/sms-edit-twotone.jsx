import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/rtddo-bxc.css';
import '../../css/n/n148k8bqn.css';
import '../../css/n/n52mgrb1s.css';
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
		"content": `<g class="j7fmnlb4r"><path class="rtddo-bxc"/><path class="n148k8bqn"/><g class="n52mgrb1s"><path class="wzmre3tqm"/><path class="l1wuspkcb"/></g></g>`,
		"fallback": "fmicon:sms-edit-twotone",
	});
}

export default Component;
