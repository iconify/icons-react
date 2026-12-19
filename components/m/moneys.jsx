import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/ten8y4brz.css';
import '../../css/r/rz2m8cckv.css';
import '../../css/f/f00bjibwu.css';
import '../../css/d/dn30i4fxf.css';
import '../../css/v/vourqcczb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ten8y4brz"/><path class="rz2m8cckv"/><path class="f00bjibwu"/><path class="dn30i4fxf"/><path class="vourqcczb"/></g>`,
		"fallback": "fmicon:moneys",
	});
}

export default Component;
