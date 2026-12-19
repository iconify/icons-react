import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m6f_avv4x.css';
import '../../css/o/oo9cbacul.css';
import '../../css/z/zr7i3lbnb.css';
import '../../css/v/v4kg3mbjk.css';
import '../../css/s/s7ntbhbqa.css';
import '../../css/w/wi2p_ccbv.css';
import '../../css/u/uhs26m_ey.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m6f_avv4x"/><path class="oo9cbacul"/><path class="zr7i3lbnb"/><path class="v4kg3mbjk"/><path class="s7ntbhbqa"/><path class="wi2p_ccbv"/><path class="uhs26m_ey"/></g>`,
		"fallback": "fmicon:pen-tool-2-bulk",
	});
}

export default Component;
