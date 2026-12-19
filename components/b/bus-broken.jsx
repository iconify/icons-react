import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/juyrx-2ak.css';
import '../../css/s/s0znsre6f.css';
import '../../css/k/k2_lkubhc.css';
import '../../css/m/m-ghnpsnw.css';
import '../../css/x/x3bnw-b7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="juyrx-2ak"/><path class="s0znsre6f"/><path class="k2_lkubhc"/><path class="m-ghnpsnw"/><path class="x3bnw-b7g"/></g>`,
		"fallback": "fmicon:bus-broken",
	});
}

export default Component;
