import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xno640bdm.css';
import '../../css/z/zeeubibxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="9" x2="9" y1="4" y2="14.5"/><circle class="xno640bdm"/><line x1="15" x2="15" y1="4" y2="14.5"/><circle class="zeeubibxz"/></g>`,
		"fallback": "nodo:priority-medium",
	});
}

export default Component;
