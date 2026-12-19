import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/tlu8wub2l.css';
import '../../css/m/mh8g7abxm.css';
import '../../css/q/qwfz2_u9f.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/w/w6hf1hb4d.css';
import '../../css/m/mz_w9ybgf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="tlu8wub2l"/><path class="mh8g7abxm"/><path class="qwfz2_u9f"/></g><path class="g7faa2bnd"/><path class="w6hf1hb4d"/><path class="mz_w9ybgf"/></g>`,
		"fallback": "fmicon:grid-7-duotone",
	});
}

export default Component;
