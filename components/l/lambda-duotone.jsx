import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/quq_jfbpu.css';
import '../../css/e/ejdgzdbvo.css';
import '../../css/i/ila84ib-y.css';
import '../../css/a/aadngtb_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="quq_jfbpu"/><path class="ejdgzdbvo"/><path class="ila84ib-y"/><path class="aadngtb_v"/></g>`,
		"fallback": "kineticons:lambda-duotone",
	});
}

export default Component;
