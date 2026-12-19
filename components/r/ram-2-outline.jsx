import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lmrk_mbpc.css';
import '../../css/t/t3pqq8bxf.css';
import '../../css/s/srvbalbfy.css';
import '../../css/p/pw8ef8ntu.css';
import '../../css/y/yz0_efiiu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lmrk_mbpc"/><path class="t3pqq8bxf"/><path class="srvbalbfy"/><path class="pw8ef8ntu"/><path class="yz0_efiiu"/></g>`,
		"fallback": "fmicon:ram-2-outline",
	});
}

export default Component;
