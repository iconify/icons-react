import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/p4dshbd-t.css';
import '../../css/l/lns2ezb_h.css';
import '../../css/o/oq-k8kbgm.css';
import '../../css/h/hao-6-b_v.css';
import '../../css/e/ea7su8r2y.css';
import '../../css/m/mcq69hd8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="p4dshbd-t"/><path class="lns2ezb_h"/><path class="oq-k8kbgm"/><path class="hao-6-b_v"/><path class="ea7su8r2y"/><path class="mcq69hd8f"/></g>`,
		"fallback": "fmicon:money-4-broken",
	});
}

export default Component;
