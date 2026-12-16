import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/qp837lmuw.css';
import '../../css/j/j88-apb4o.css';
import '../../css/a/awx0r9bhj.css';
import '../../css/u/uer3pobcq.css';
import '../../css/i/i6k8hv_9c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="qp837lmuw"/><path class="j88-apb4o wm-k"/><path class="awx0r9bhj wm-a"/><path class="uer3pobcq wm-k"/><path class="i6k8hv_9c wm-a"/></g>`,
		"fallback": "withicons:leafy-green-sketch",
	});
}

export default Component;
