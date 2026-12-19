import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/rec942bmv.css';
import '../../css/v/v_j1rabcj.css';
import '../../css/p/pzmxfw-cs.css';
import '../../css/v/v99dp3bqv.css';
import '../../css/y/ywferbe_w.css';
import '../../css/u/uodngyshq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="rec942bmv"/><path class="v_j1rabcj"/><path class="pzmxfw-cs"/><path class="v99dp3bqv"/><path class="ywferbe_w"/><path class="uodngyshq"/></g>`,
		"fallback": "fmicon:arrow-swap-horizontal-broken",
	});
}

export default Component;
