import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zggie-bju.css';
import '../../css/l/l151tac3q.css';
import '../../css/m/mbctw_bbe.css';
import '../../css/q/qd_-lobrj.css';
import '../../css/g/g483o6p5g.css';
import '../../css/m/mujog_axm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zggie-bju"/><path class="l151tac3q"/><path class="mbctw_bbe"/><path class="qd_-lobrj"/><path class="g483o6p5g"/><path class="mujog_axm"/></g>`,
		"fallback": "fmicon:receipt-item-broken",
	});
}

export default Component;
