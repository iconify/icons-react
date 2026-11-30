import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mztsu3b3c.css';
import '../../css/o/onqhcnh3x.css';
import '../../css/l/lckgsnbyu.css';
import '../../css/i/ioz43ng1t.css';
import '../../css/i/i_5hckbmf.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/u/uadefenvd.css';
import '../../css/y/yu0hmcc_c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mztsu3b3c"/><path class="onqhcnh3x"/><path class="lckgsnbyu"/><path class="ioz43ng1t"/><path class="i_5hckbmf"/><path class="sxs-rfblv"/><path class="uadefenvd"/><path class="yu0hmcc_c"/></g>`,
		"fallback": "kineticons:webcam-off-duotone",
	});
}

export default Component;
