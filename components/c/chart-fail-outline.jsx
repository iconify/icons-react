import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p2lbmnn0c.css';
import '../../css/m/m_0i6bcvs.css';
import '../../css/v/vvun_rbfi.css';
import '../../css/n/nrlzwbbeb.css';
import '../../css/t/tyg_d6lpu.css';
import '../../css/q/qf5mjib5k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p2lbmnn0c"/><path class="m_0i6bcvs"/><path class="vvun_rbfi"/><path class="nrlzwbbeb"/><path class="tyg_d6lpu"/><path class="qf5mjib5k"/></g>`,
		"fallback": "fmicon:chart-fail-outline",
	});
}

export default Component;
