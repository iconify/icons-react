import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m_c-xk44u.css';
import '../../css/t/t8oxy7d5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m_c-xk44u"/><line x1="4" x2="14.5" y1="8.5" y2="8.5"/><circle class="t8oxy7d5f"/><line x1="4" x2="4" y1="7" y2="10"/></g>`,
		"fallback": "nodo:post-horn",
	});
}

export default Component;
