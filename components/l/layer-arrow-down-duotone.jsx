import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x5q5-5bwz.css';
import '../../css/t/t9ia5kx4y.css';
import '../../css/q/qcbrocznm.css';
import '../../css/i/isxp65bzc.css';
import '../../css/v/v_dh6mo2s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="x5q5-5bwz"/><path class="t9ia5kx4y"/><path class="qcbrocznm"/><path class="isxp65bzc"/><path class="v_dh6mo2s"/></g>`,
		"fallback": "kineticons:layer-arrow-down-duotone",
	});
}

export default Component;
