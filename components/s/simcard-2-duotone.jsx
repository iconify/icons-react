import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/j/j-w8v-bfx.css';
import '../../css/s/s2fy49jgq.css';
import '../../css/a/azy4jv5dr.css';
import '../../css/b/bq1_vjbfd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="j-w8v-bfx"/><path class="s2fy49jgq"/></g><path class="azy4jv5dr"/><path class="bq1_vjbfd"/></g>`,
		"fallback": "fmicon:simcard-2-duotone",
	});
}

export default Component;
