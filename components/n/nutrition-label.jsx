import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gijo9fbtp.css';
import '../../css/a/awpoq1b0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gijo9fbtp"/><line x1="5" x2="19" y1="9.5" y2="9.5"/><line x1="8" x2="16" y1="6.25" y2="6.25"/><path class="awpoq1b0m"/></g>`,
		"fallback": "nodo:nutrition-label",
	});
}

export default Component;
