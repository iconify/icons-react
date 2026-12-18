import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_0eihbwc.css';
import '../../css/k/kjsokvbpl.css';
import '../../css/e/e32n0zb3l.css';
import '../../css/h/hta5h2bdl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g_0eihbwc"/><circle class="kjsokvbpl"/><circle class="e32n0zb3l"/><circle class="hta5h2bdl"/></g>`,
		"fallback": "nodo:cloud-hail",
	});
}

export default Component;
