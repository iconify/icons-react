import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vlq2e72ak.css';
import '../../css/s/su3ccvbfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="13.5" y1="5" y2="5"/><line x1="3.5" x2="13.5" y1="10.5" y2="10.5"/><line x1="3.5" x2="9" y1="16" y2="16"/><circle class="vlq2e72ak"/><path class="su3ccvbfq"/></g>`,
		"fallback": "nodo:lyrics",
	});
}

export default Component;
