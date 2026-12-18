import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yvllehc_c.css';
import '../../css/j/jjka8vbdr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yvllehc_c"/><circle class="jjka8vbdr"/></g>`,
		"fallback": "nodo:toggle-right",
	});
}

export default Component;
