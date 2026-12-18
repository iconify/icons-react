import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hcpv21buq.css';
import '../../css/h/hgmq58j-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hcpv21buq"/><line x1="8.75" x2="15.25" y1="11.25" y2="11.25"/><path class="hgmq58j-w"/></g>`,
		"fallback": "nodo:health-insurance-check",
	});
}

export default Component;
