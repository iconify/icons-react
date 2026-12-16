import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tv7hhnbtp.css';
import '../../css/d/d0jqn_iij.css';
import '../../css/j/jenlinssq.css';
import '../../css/v/vdd06g1yx.css';
import '../../css/y/yaet50byx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tv7hhnbtp wm-k"/><circle class="d0jqn_iij"/><circle class="jenlinssq"/><path class="vdd06g1yx"/><path class="wm-a yaet50byx"/></g>`,
		"fallback": "withicons:black-cat",
	});
}

export default Component;
