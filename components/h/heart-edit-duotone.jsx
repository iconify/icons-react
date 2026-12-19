import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/fji7q0bid.css';
import '../../css/o/ovhw6fb-p.css';
import '../../css/v/vn9ay3b_g.css';
import '../../css/b/bgg_eib7b.css';
import '../../css/q/qmdizsbgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="fji7q0bid"/><path class="ovhw6fb-p"/></g><path class="vn9ay3b_g"/><path class="bgg_eib7b"/><path class="qmdizsbgq"/></g>`,
		"fallback": "fmicon:heart-edit-duotone",
	});
}

export default Component;
