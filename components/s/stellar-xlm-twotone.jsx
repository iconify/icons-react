import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/r4_1_4dut.css';
import '../../css/s/s625zab_u.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/h/hb469d-7y.css';
import '../../css/s/sp0wl-b6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="r4_1_4dut"/><path class="s625zab_u"/><g class="n52mgrb1s"><path class="hb469d-7y"/><path class="sp0wl-b6v"/></g></g>`,
		"fallback": "fmicon:stellar-xlm-twotone",
	});
}

export default Component;
