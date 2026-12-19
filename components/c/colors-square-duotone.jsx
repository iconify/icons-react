import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/g-zm7bcuf.css';
import '../../css/q/qadnnsk5f.css';
import '../../css/z/zjps7x0vd.css';
import '../../css/x/xgd-yeifr.css';
import '../../css/m/mps07obcy.css';
import '../../css/l/leh1jnpzy.css';
import '../../css/j/jiehezbdq.css';
import '../../css/g/g7faa2bnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="g-zm7bcuf"/><path class="qadnnsk5f"/><path class="zjps7x0vd"/><path class="xgd-yeifr"/></g><path class="mps07obcy"/><path class="leh1jnpzy"/><path class="jiehezbdq"/><path class="g7faa2bnd"/></g>`,
		"fallback": "fmicon:colors-square-duotone",
	});
}

export default Component;
