import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ub8i_wb2y.css';
import '../../css/g/g5s738u_w.css';
import '../../css/d/d-r9l4d2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ub8i_wb2y"/><path class="g5s738u_w"/><path class="d-r9l4d2j"/></g>`,
		"fallback": "fmicon:emercoin-emc-broken",
	});
}

export default Component;
