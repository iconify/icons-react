import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d_q60wbds.css';
import '../../css/q/q28putbjm.css';
import '../../css/l/lyh8c17jd.css';
import '../../css/j/jqoz54sjj.css';
import '../../css/h/hf4medc5o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d_q60wbds"/><path class="q28putbjm"/><path class="lyh8c17jd"/><path class="jqoz54sjj"/><path class="hf4medc5o"/></g>`,
		"fallback": "kineticons:sundae-filled",
	});
}

export default Component;
