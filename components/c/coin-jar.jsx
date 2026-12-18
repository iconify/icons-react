import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mdcpemi9x.css';
import '../../css/q/qgtb45bno.css';
import '../../css/i/ide5axbrv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="mdcpemi9x"/><path class="qgtb45bno"/><circle class="ide5axbrv"/><line x1="12" x2="12" y1="13.75" y2="16.25"/></g>`,
		"fallback": "nodo:coin-jar",
	});
}

export default Component;
