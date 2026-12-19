import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/f/f1hwuwhil.css';
import '../../css/z/z1enbdcfo.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/g/g_9z3j86y.css';
import '../../css/r/rh_u8_q4e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="f1hwuwhil"/><path class="z1enbdcfo"/></g><path class="g7faa2bnd"/><path class="g_9z3j86y"/><path class="rh_u8_q4e"/></g>`,
		"fallback": "fmicon:instagram-duotone",
	});
}

export default Component;
