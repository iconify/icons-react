import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t0lv0n_yl.css';
import '../../css/m/m_vxu2eso.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t0lv0n_yl"/><path class="m_vxu2eso"/><line x1="8.65" x2="5.48" y1="13.03" y2="9.5"/><line x1="10.79" x2="9.64" y1="11.9" y2="7.29"/><line x1="13.21" x2="14.36" y1="11.9" y2="7.29"/><line x1="15.35" x2="18.52" y1="13.03" y2="9.5"/></g>`,
		"fallback": "nodo:hand-fan",
	});
}

export default Component;
