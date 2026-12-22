import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/ocd8p2bvn.css';
import '../../css/q/q2jtl_b0v.css';
import '../../css/d/d5oh6mbye.css';
import '../../css/t/t1vrfacks.css';
import '../../css/o/o_gtsi6ww.css';
import '../../css/m/mt9ncy_0r.css';
import '../../css/d/d_lh_hbpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ocd8p2bvn"/><path class="q2jtl_b0v"/><path class="d5oh6mbye"/><path class="t1vrfacks"/><path class="o_gtsi6ww"/><path class="mt9ncy_0r"/><path class="d_lh_hbpe"/></g>`,
		"fallback": "matita:wind-arrow-down",
	});
}

export default Component;
