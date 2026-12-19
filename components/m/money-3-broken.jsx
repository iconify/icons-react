import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/p4dshbd-t.css';
import '../../css/l/lns2ezb_h.css';
import '../../css/l/lkli-dbel.css';
import '../../css/w/wac5fmx9p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="p4dshbd-t"/><path class="lns2ezb_h"/><path class="lkli-dbel"/><path class="wac5fmx9p"/></g>`,
		"fallback": "fmicon:money-3-broken",
	});
}

export default Component;
