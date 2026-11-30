import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qcwfsibjj.css';
import '../../css/w/wu1laubpu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qcwfsibjj"/><path class="wu1laubpu"/></g>`,
		"fallback": "kineticons:check-duotone",
	});
}

export default Component;
