import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qbghwhbzo.css';
import '../../css/y/yu-tr6lbc.css';
import '../../css/v/vxiq153yq.css';
import '../../css/r/r5e4idccu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="qbghwhbzo"/><path class="yu-tr6lbc"/><path class="vxiq153yq"/><path class="r5e4idccu"/></g>`,
		"fallback": "kubai-line:cloud-sleet",
	});
}

export default Component;
