import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/moa-qlytm.css';
import '../../css/u/u0e1-vdfg.css';
import '../../css/r/rd_7s2bmd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="moa-qlytm"/><path class="u0e1-vdfg"/><path class="rd_7s2bmd"/></g>`,
		"fallback": "fmicon:slider-horizontal-2-twotone",
	});
}

export default Component;
