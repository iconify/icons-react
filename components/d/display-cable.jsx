import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pjy2_uo1h.css';
import '../../css/z/zgt1prbul.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pjy2_uo1h"/><rect class="zgt1prbul"/><line x1="9.5" x2="14.5" y1="11.5" y2="11.5"/><line x1="12" x2="12" y1="15" y2="21"/></g>`,
		"fallback": "nodo:display-cable",
	});
}

export default Component;
