import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/bxnrejcyt.css';
import '../../css/h/h3d2pfbku.css';
import '../../css/o/o03c43b3g.css';
import '../../css/k/ks1o9bbsb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="bxnrejcyt"/><path class="h3d2pfbku"/></g><path class="o03c43b3g"/><path class="ks1o9bbsb"/></g>`,
		"fallback": "fmicon:notification-circle-duotone",
	});
}

export default Component;
