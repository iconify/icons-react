import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/ta4se0wkt.css';
import '../../css/t/tunie4otz.css';
import '../../css/h/hp9jxgk4f.css';
import '../../css/k/kha46zbgx.css';
import '../../css/i/iw23lqhck.css';
import '../../css/s/sg1l_qa6n.css';
import '../../css/v/vp1oonyuw.css';
import '../../css/d/d0sh7wpjb.css';
import '../../css/t/t_bs-5c4r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ta4se0wkt"/><path class="tunie4otz"/><path class="hp9jxgk4f"/></g><path class="kha46zbgx"/><path class="iw23lqhck"/><path class="sg1l_qa6n"/><path class="vp1oonyuw"/><path class="d0sh7wpjb"/><path class="t_bs-5c4r"/></g>`,
		"fallback": "fmicon:document-copy-duotone",
	});
}

export default Component;
