import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cfps_pb4e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cfps_pb4e"/><line x1="9" x2="9" y1="3.25" y2="6.75"/><line x1="15" x2="15" y1="3.25" y2="6.75"/><line x1="9" x2="15" y1="11.5" y2="11.5"/></g>`,
		"fallback": "nodo:dress",
	});
}

export default Component;
