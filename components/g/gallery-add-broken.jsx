import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/s/s-f-rdbpt.css';
import '../../css/d/deay8pb2b.css';
import '../../css/o/offx78oxu.css';
import '../../css/y/ykt6fnble.css';
import '../../css/i/inxqpbcjq.css';
import '../../css/w/wf8cid3hv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="s-f-rdbpt"/><path class="deay8pb2b"/><path class="offx78oxu"/><path class="ykt6fnble"/><path class="inxqpbcjq"/><path class="wf8cid3hv"/></g>`,
		"fallback": "fmicon:gallery-add-broken",
	});
}

export default Component;
