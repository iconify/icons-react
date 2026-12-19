import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/g/gqmipd94t.css';
import '../../css/q/qd-wqoztb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="gqmipd94t"/><path class="qd-wqoztb"/></g>`,
		"fallback": "fmicon:message-2",
	});
}

export default Component;
