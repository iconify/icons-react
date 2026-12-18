import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j-5e5ebuq.css';
import '../../css/y/ybufkabpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j-5e5ebuq"/><circle class="ybufkabpo"/></g>`,
		"fallback": "nodo:bell-dot",
	});
}

export default Component;
