import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/t/tpxikboii.css';
import '../../css/b/bstxfbc9v.css';
import '../../css/n/nohabaccn.css';
import '../../css/y/yx_yucctm.css';
import '../../css/w/wf8cid3hv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="tpxikboii"/><path class="bstxfbc9v"/><path class="nohabaccn"/><path class="yx_yucctm"/><path class="wf8cid3hv"/></g>`,
		"fallback": "fmicon:gallery-remove",
	});
}

export default Component;
