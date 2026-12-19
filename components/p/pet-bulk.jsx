import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/smc5xxbky.css';
import '../../css/x/xynobdbpg.css';
import '../../css/t/tplk-bvai.css';
import '../../css/a/a4_umgbtc.css';
import '../../css/t/txwnuzkvj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="smc5xxbky"/><path class="xynobdbpg"/><path class="tplk-bvai"/><path class="a4_umgbtc"/><path class="txwnuzkvj"/></g>`,
		"fallback": "fmicon:pet-bulk",
	});
}

export default Component;
