import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gp_8x1bzb.css';
import '../../css/i/ilqv3bb0i.css';
import '../../css/d/d01-dbc6p.css';
import '../../css/i/i58dq7vfd.css';
import '../../css/u/udgse8txy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="gp_8x1bzb"><path class="ilqv3bb0i"/><path class="d01-dbc6p"/><path class="i58dq7vfd"/><path class="udgse8txy"/></g>`,
		"fallback": "kubai-line:chart-bar-decreasing",
	});
}

export default Component;
