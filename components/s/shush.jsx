import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/je_l-3sdq.css';
import '../../css/b/b75zwm9un.css';
import '../../css/l/lzv0xjbga.css';
import '../../css/m/m_r0_ib6g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="je_l-3sdq"/><path class="b75zwm9un"/><circle class="lzv0xjbga"/><circle class="m_r0_ib6g"/><line x1="7.5" x2="8.75" y1="15.75" y2="15.75"/><line x1="15.25" x2="16.5" y1="15.75" y2="15.75"/></g>`,
		"fallback": "nodo:shush",
	});
}

export default Component;
