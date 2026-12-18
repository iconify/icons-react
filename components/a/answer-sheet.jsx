import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/skt8xiv2c.css';
import '../../css/u/u-jm2bhfx.css';
import '../../css/i/ia1j91t3k.css';
import '../../css/u/u1r3bl39p.css';
import '../../css/m/m_on_qb2j.css';
import '../../css/t/tfwklnb4k.css';
import '../../css/r/r8bkz6t1y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="skt8xiv2c"/><circle class="u-jm2bhfx"/><circle class="ia1j91t3k"/><circle class="u1r3bl39p"/><circle class="m_on_qb2j"/><circle class="tfwklnb4k"/><circle class="r8bkz6t1y"/></g>`,
		"fallback": "nodo:answer-sheet",
	});
}

export default Component;
