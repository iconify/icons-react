import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/a_3o88bxn.css';
import '../../css/j/jl2tn1bar.css';
import '../../css/t/t1mbsacgb.css';
import '../../css/t/t2_g_mbun.css';
import '../../css/o/okql45bai.css';
import '../../css/m/mqrg69cav.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="a_3o88bxn"/><path class="jl2tn1bar"/><path class="t1mbsacgb"/><path class="t2_g_mbun"/><path class="okql45bai"/><path class="mqrg69cav"/></g>`,
		"fallback": "fmicon:money-2-twotone",
	});
}

export default Component;
