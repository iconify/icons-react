import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kwamf-fdv.css';
import '../../css/o/oms_t0bkr.css';
import '../../css/p/pi_m5hwos.css';
import '../../css/a/a3qaayall.css';
import '../../css/q/qm73utbsg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="kwamf-fdv"/><path class="oms_t0bkr"/><path class="pi_m5hwos"/><path class="a3qaayall"/><path class="qm73utbsg"/></g>`,
		"fallback": "kubai-line:cookie",
	});
}

export default Component;
