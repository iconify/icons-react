import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tqpszjnlt.css';
import '../../css/n/nn2mznbaj.css';
import '../../css/w/w8yfmnq3e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tqpszjnlt"/><rect class="nn2mznbaj"/><path class="w8yfmnq3e"/></g>`,
		"fallback": "nodo:clipboard-check",
	});
}

export default Component;
