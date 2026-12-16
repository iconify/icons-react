import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/myeh8k04y.css';
import '../../css/e/ehbolgegt.css';
import '../../css/q/q2nddvb4y.css';
import '../../css/q/qv2xgvbek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="myeh8k04y"/><path class="ehbolgegt wm-a"/><path class="q2nddvb4y"/><path class="qv2xgvbek wm-a"/></g>`,
		"fallback": "withicons:folder-input-duo",
	});
}

export default Component;
