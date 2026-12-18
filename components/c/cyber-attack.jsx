import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i1pwzibhb.css';
import '../../css/x/xjxqslyzy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i1pwzibhb"/><line x1="21.25" x2="11" y1="2.75" y2="13"/><path class="xjxqslyzy"/></g>`,
		"fallback": "nodo:cyber-attack",
	});
}

export default Component;
