import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vbs30mbob.css';
import '../../css/g/g0vhqbc9v.css';
import '../../css/w/wzxz80t2b.css';
import '../../css/h/ha5kh_bzp.css';
import '../../css/e/er3j0lk0d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vbs30mbob"/><path class="g0vhqbc9v"/><path class="wzxz80t2b"/></g><path class="ha5kh_bzp"/><path class="er3j0lk0d"/></g>`,
		"fallback": "fmicon:refresh-duotone",
	});
}

export default Component;
