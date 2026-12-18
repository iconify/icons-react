import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nvxi0kbsn.css';
import '../../css/f/fi3y9xt4m.css';
import '../../css/m/m_luc4bbd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nvxi0kbsn"/><rect class="fi3y9xt4m"/><line x1="12" x2="13.75" y1="9.5" y2="5.5"/><circle class="m_luc4bbd"/></g>`,
		"fallback": "nodo:toilet-brush",
	});
}

export default Component;
