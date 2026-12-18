import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a407psbyu.css';
import '../../css/m/myioyvw6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="8" x2="8" y1="3" y2="8.5"/><line x1="16" x2="16" y1="3" y2="8.5"/><path class="a407psbyu"/><path class="myioyvw6t"/></g>`,
		"fallback": "nodo:overalls",
	});
}

export default Component;
