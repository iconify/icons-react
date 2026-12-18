import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_akl_bco.css';
import '../../css/m/m_r0_ib6g.css';
import '../../css/n/nois3u-zo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h_akl_bco"/><circle class="m_r0_ib6g"/><path class="nois3u-zo"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:smile-off",
	});
}

export default Component;
