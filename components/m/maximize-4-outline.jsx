import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vxfqw_oqb.css';
import '../../css/t/thq0ubbqn.css';
import '../../css/q/qlpi_wb1l.css';
import '../../css/a/anmz0cbiy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vxfqw_oqb"/><path class="thq0ubbqn"/><path class="qlpi_wb1l"/><path class="anmz0cbiy"/></g>`,
		"fallback": "fmicon:maximize-4-outline",
	});
}

export default Component;
