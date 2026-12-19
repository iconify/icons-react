import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/kgboqa7fa.css';
import '../../css/e/eanq_7dvb.css';
import '../../css/o/o5y31wb6p.css';
import '../../css/u/un4sigipg.css';
import '../../css/m/mr_n8mbed.css';
import '../../css/o/otk2r1o4d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="kgboqa7fa"/><path class="eanq_7dvb"/><path class="o5y31wb6p"/></g><path class="un4sigipg"/><path class="mr_n8mbed"/><path class="otk2r1o4d"/></g>`,
		"fallback": "fmicon:creative-commons-duotone",
	});
}

export default Component;
