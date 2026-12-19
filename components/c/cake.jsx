import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yw2wdncae.css';
import '../../css/r/rfl_q0bac.css';
import '../../css/z/zhyx8y8kt.css';
import '../../css/e/ek4epnbke.css';
import '../../css/y/yyhbytbjr.css';
import '../../css/r/r0w03iy2f.css';
import '../../css/l/ljad-6hjd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yw2wdncae"/><path class="rfl_q0bac"/><path class="zhyx8y8kt"/><path class="ek4epnbke"/><path class="yyhbytbjr"/><path class="r0w03iy2f"/><path class="ljad-6hjd"/></g>`,
		"fallback": "fmicon:cake",
	});
}

export default Component;
