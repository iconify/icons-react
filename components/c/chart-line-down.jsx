import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y4yub1b5g.css';
import '../../css/q/qb8wgs1dk.css';
import '../../css/t/tudgjj5pv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y4yub1b5g"/><path class="qb8wgs1dk"/><path class="tudgjj5pv"/></g>`,
		"fallback": "kubai-line:chart-line-down",
	});
}

export default Component;
