import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/n/n1r_qwbhb.css';
import '../../css/d/dxgsu15_a.css';
import '../../css/e/exzgzbbka.css';
import '../../css/a/an8doebpz.css';
import '../../css/h/h3rpnxbgu.css';
import '../../css/p/pqvckkbnh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="n1r_qwbhb"/><path class="dxgsu15_a"/><path class="exzgzbbka"/></g><path class="an8doebpz"/><path class="h3rpnxbgu"/><path class="pqvckkbnh"/></g>`,
		"fallback": "fmicon:medal-star-duotone",
	});
}

export default Component;
