import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jouqgratb.css';
import '../../css/s/scc3vjf9j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jouqgratb"/><rect class="scc3vjf9j"/><line x1="9" x2="15" y1="12" y2="12"/></g>`,
		"fallback": "nodo:light-switch",
	});
}

export default Component;
