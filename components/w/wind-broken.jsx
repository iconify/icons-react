import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/c7ez4obfk.css';
import '../../css/q/q7a_i7_xr.css';
import '../../css/s/st53xmbwn.css';
import '../../css/d/dzijqza1o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="c7ez4obfk"/><path class="q7a_i7_xr"/><path class="st53xmbwn"/><path class="dzijqza1o"/></g>`,
		"fallback": "fmicon:wind-broken",
	});
}

export default Component;
