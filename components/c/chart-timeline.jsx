import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t2wed9bqo.css';
import '../../css/f/fdckg7q0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="t2wed9bqo"/><line x1="9" x2="9" y1="13" y2="18.5"/><line x1="15" x2="15" y1="13" y2="18.5"/><path class="fdckg7q0o"/></g>`,
		"fallback": "nodo:chart-timeline",
	});
}

export default Component;
