import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iz_pqlzjt.css';
import '../../css/z/z8n_z-whs.css';
import '../../css/r/r_8k10bal.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iz_pqlzjt"/><line x1="3" x2="21" y1="4.5" y2="4.5"/><line x1="3" x2="15" y1="19.5" y2="19.5"/><path class="z8n_z-whs"/><circle class="r_8k10bal"/></g>`,
		"fallback": "nodo:breakpoint-conditional",
	});
}

export default Component;
