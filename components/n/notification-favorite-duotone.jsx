import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/bxnrejcyt.css';
import '../../css/g/gz2bykb5e.css';
import '../../css/t/tc709dzqr.css';
import '../../css/o/o03c43b3g.css';
import '../../css/f/f92shk5ty.css';
import '../../css/s/sqj1bgcgg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="bxnrejcyt"/><path class="gz2bykb5e"/><path class="tc709dzqr"/></g><path class="o03c43b3g"/><path class="f92shk5ty"/><path class="sqj1bgcgg"/></g>`,
		"fallback": "fmicon:notification-favorite-duotone",
	});
}

export default Component;
