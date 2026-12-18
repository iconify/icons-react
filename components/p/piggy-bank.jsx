import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bcms79cfq.css';
import '../../css/s/si1_z3rsm.css';
import '../../css/v/vnz5tbbff.css';
import '../../css/b/bvb0d3bvi.css';
import '../../css/z/zulcdtb_n.css';
import '../../css/z/z2f_2t7_o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bcms79cfq"/><path class="si1_z3rsm"/><path class="vnz5tbbff"/><path class="bvb0d3bvi"/><path class="zulcdtb_n"/><circle class="z2f_2t7_o"/></g>`,
		"fallback": "biskit:piggy-bank",
	});
}

export default Component;
