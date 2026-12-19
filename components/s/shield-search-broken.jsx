import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/oqqvq4bly.css';
import '../../css/u/u1vdplz-o.css';
import '../../css/y/ynpisjo0p.css';
import '../../css/w/wk0_gmb_j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="oqqvq4bly"/><path class="u1vdplz-o"/><path class="ynpisjo0p"/><path class="wk0_gmb_j"/></g>`,
		"fallback": "fmicon:shield-search-broken",
	});
}

export default Component;
