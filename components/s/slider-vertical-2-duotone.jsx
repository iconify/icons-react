import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/ddx28hbbj.css';
import '../../css/u/uorc4bcwc.css';
import '../../css/o/ojg3gq_ii.css';
import '../../css/z/zb_52pb-p.css';
import '../../css/k/knj6ri2at.css';
import '../../css/t/tjrlecc7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ddx28hbbj"/><path class="uorc4bcwc"/><path class="ojg3gq_ii"/></g><path class="zb_52pb-p"/><path class="knj6ri2at"/><path class="tjrlecc7j"/></g>`,
		"fallback": "fmicon:slider-vertical-2-duotone",
	});
}

export default Component;
