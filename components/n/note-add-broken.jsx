import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/ryepebbhb.css';
import '../../css/i/ib1lal6cq.css';
import '../../css/k/kwnekacnl.css';
import '../../css/o/oavnvybpd.css';
import '../../css/w/w7--b0bsu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ryepebbhb"/><path class="ib1lal6cq"/><path class="kwnekacnl"/><path class="oavnvybpd"/><path class="w7--b0bsu"/></g>`,
		"fallback": "fmicon:note-add-broken",
	});
}

export default Component;
