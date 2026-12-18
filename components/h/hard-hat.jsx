import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ud_u4kb2p.css';
import '../../css/c/cl77yyo5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ud_u4kb2p"/><rect class="cl77yyo5q"/></g>`,
		"fallback": "nodo:hard-hat",
	});
}

export default Component;
