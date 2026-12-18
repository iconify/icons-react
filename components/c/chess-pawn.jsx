import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z2o0ujiuj.css';
import '../../css/o/ov21rmbwq.css';
import '../../css/k/kwvav1b0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="z2o0ujiuj"/><path class="ov21rmbwq"/><rect class="kwvav1b0n"/><line x1="8.25" x2="15.75" y1="14.25" y2="14.25"/></g>`,
		"fallback": "nodo:chess-pawn",
	});
}

export default Component;
