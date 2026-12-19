import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/w829if8bc.css';
import '../../css/d/d58xes95r.css';
import '../../css/x/xgmvxl2bo.css';
import '../../css/x/xmj132a2k.css';
import '../../css/l/lqcoebsvd.css';
import '../../css/o/o7ifiabfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="w829if8bc"/><path class="d58xes95r"/><path class="xgmvxl2bo"/></g><path class="xmj132a2k"/><path class="lqcoebsvd"/><path class="o7ifiabfq"/></g>`,
		"fallback": "fmicon:search-zoom-out-2-duotone",
	});
}

export default Component;
