import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ihz3ecgtt.css';
import '../../css/m/mqr7uytzb.css';
import '../../css/d/d9fk16mcc.css';
import '../../css/n/ne_b8wtyo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ihz3ecgtt"/><path class="mqr7uytzb"/><path class="d9fk16mcc"/><path class="ne_b8wtyo"/></g>`,
		"fallback": "kineticons:square-arrow-out-down-right-duotone",
	});
}

export default Component;
