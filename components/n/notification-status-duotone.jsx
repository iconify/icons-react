import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/bxnrejcyt.css';
import '../../css/g/gz2bykb5e.css';
import '../../css/e/ea8_x_f2x.css';
import '../../css/m/m9koymp5j.css';
import '../../css/o/o03c43b3g.css';
import '../../css/b/bpzzx9vaz.css';
import '../../css/q/qgtrmtb-z.css';
import '../../css/f/f92shk5ty.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="bxnrejcyt"/><path class="gz2bykb5e"/><path class="ea8_x_f2x"/><path class="m9koymp5j"/></g><path class="o03c43b3g"/><path class="bpzzx9vaz"/><path class="qgtrmtb-z"/><path class="f92shk5ty"/></g>`,
		"fallback": "fmicon:notification-status-duotone",
	});
}

export default Component;
