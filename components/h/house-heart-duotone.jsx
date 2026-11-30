import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qc-qo0m-p.css';
import '../../css/d/d4ppg3peb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qc-qo0m-p"/><path class="d4ppg3peb"/><path class="qc-qo0m-p"/></g>`,
		"fallback": "kineticons:house-heart-duotone",
	});
}

export default Component;
