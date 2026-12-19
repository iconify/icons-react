import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/o/o59qh1b3j.css';
import '../../css/y/yp86rinqc.css';
import '../../css/m/m74n0xbyh.css';
import '../../css/s/s6z2ckbza.css';
import '../../css/l/l_1arp7-v.css';
import '../../css/m/m6vr_obiv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><g class="n52mgrb1s"><path class="o59qh1b3j"/><path class="yp86rinqc"/><path class="m74n0xbyh"/></g><path class="s6z2ckbza"/><path class="l_1arp7-v"/><path class="m6vr_obiv"/></g>`,
		"fallback": "fmicon:rocket-bulk",
	});
}

export default Component;
