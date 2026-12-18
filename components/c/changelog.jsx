import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/ql3ovbcxp.css';
import '../../css/o/oy_xxhb2n.css';
import '../../css/q/qe0p1sbxm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ql3ovbcxp"/><circle class="oy_xxhb2n"/><circle class="qe0p1sbxm"/><line x1="5.5" x2="5.5" y1="7.25" y2="10.25"/><line x1="5.5" x2="5.5" y1="13.75" y2="16.75"/><line x1="10" x2="20.5" y1="5.5" y2="5.5"/><line x1="10" x2="18" y1="12" y2="12"/><line x1="10" x2="15.5" y1="18.5" y2="18.5"/></g>`,
		"fallback": "nodo:changelog",
	});
}

export default Component;
