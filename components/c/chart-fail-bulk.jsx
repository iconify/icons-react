import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wakkbha5e.css';
import '../../css/v/vvun_rbfi.css';
import '../../css/n/nrlzwbbeb.css';
import '../../css/t/tyg_d6lpu.css';
import '../../css/m/mxhjpqmwe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wakkbha5e"/><path class="vvun_rbfi"/><path class="nrlzwbbeb"/><path class="tyg_d6lpu"/><path class="mxhjpqmwe"/></g>`,
		"fallback": "fmicon:chart-fail-bulk",
	});
}

export default Component;
