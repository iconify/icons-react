import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yitct_buo.css';
import '../../css/h/hr_b7zbei.css';
import '../../css/w/w5eydcbfa.css';
import '../../css/v/vtgmssb4h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="yitct_buo"/><path class="hr_b7zbei"/><circle class="w5eydcbfa"/><circle class="vtgmssb4h"/></g>`,
		"fallback": "nodo:person-thinking",
	});
}

export default Component;
