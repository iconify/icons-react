import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wjdxlc6cl.css';
import '../../css/q/qcyanw81p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="wjdxlc6cl"/><line x1="6.5" x2="6.5" y1="9.75" y2="14.25"/><path class="qcyanw81p"/></g>`,
		"fallback": "nodo:prompt",
	});
}

export default Component;
