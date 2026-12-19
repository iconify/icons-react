import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/z/ztmndi1nm.css';
import '../../css/j/j0x57zb8x.css';
import '../../css/b/bxr9l2bxx.css';
import '../../css/a/a0aegb_xi.css';
import '../../css/k/kpkj0nqtu.css';
import '../../css/s/squq0vios.css';
import '../../css/t/tfq-qrbxc.css';
import '../../css/n/nw1v_q10q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ztmndi1nm"/><path class="j0x57zb8x"/><path class="bxr9l2bxx"/><path class="a0aegb_xi"/><path class="kpkj0nqtu"/><path class="squq0vios"/><path class="tfq-qrbxc"/><path class="nw1v_q10q"/></g>`,
		"fallback": "fmicon:slack",
	});
}

export default Component;
