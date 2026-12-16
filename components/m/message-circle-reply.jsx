import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/v/v5fz6ctfc.css';
import '../../css/l/l75lvccwi.css';
import '../../css/t/tu4ub_d3s.css';
import '../../css/x/xc1jubl8s.css';
import '../../css/e/eda20jzdt.css';
import '../../css/r/rnjxls6sm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="v5fz6ctfc wm-shadow"/><path class="l75lvccwi"/><path class="tu4ub_d3s"/><path class="xc1jubl8s"/><path class="eda20jzdt"/><path class="rnjxls6sm"/></g>`,
		"fallback": "withicons-retro:message-circle-reply",
	});
}

export default Component;
