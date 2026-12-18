import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t88z8mbby.css';
import '../../css/v/va04j6ezz.css';
import '../../css/y/yxmpd4b0g.css';
import '../../css/z/z3th5vboi.css';
import '../../css/z/zb1a2kblm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="t88z8mbby"/><line x1="12" x2="12" y1="6.25" y2="15.5"/><path class="va04j6ezz"/><circle class="yxmpd4b0g"/><rect class="z3th5vboi"/><path class="zb1a2kblm"/></g>`,
		"fallback": "nodo:classification",
	});
}

export default Component;
