import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/s/s-f-rdbpt.css';
import '../../css/g/g-l53la0y.css';
import '../../css/o/offx78oxu.css';
import '../../css/w/wf8cid3hv.css';
import '../../css/e/e78-a5owp.css';
import '../../css/q/qcmnfdc6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="s-f-rdbpt"/><path class="g-l53la0y"/><path class="offx78oxu"/><path class="wf8cid3hv"/><path class="e78-a5owp"/><path class="qcmnfdc6t"/></g>`,
		"fallback": "fmicon:gallery-remove-broken",
	});
}

export default Component;
