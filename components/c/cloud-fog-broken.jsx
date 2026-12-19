import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/sba716bkm.css';
import '../../css/t/tbwh06bds.css';
import '../../css/a/aaey2ib5x.css';
import '../../css/p/pp8i1ub1v.css';
import '../../css/d/d-_8bsy1e.css';
import '../../css/m/msbo5-iut.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="sba716bkm"/><path class="tbwh06bds"/><path class="aaey2ib5x"/><path class="pp8i1ub1v"/><path class="d-_8bsy1e"/><path class="msbo5-iut"/></g>`,
		"fallback": "fmicon:cloud-fog-broken",
	});
}

export default Component;
