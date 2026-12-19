import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/s141gpfra.css';
import '../../css/e/esldu3bzv.css';
import '../../css/w/wgep0banq.css';
import '../../css/t/t0evi5bxj.css';
import '../../css/e/e68sc6rbz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="s141gpfra"/><path class="esldu3bzv"/></g><path class="wgep0banq"/><path class="t0evi5bxj"/><path class="e68sc6rbz"/></g>`,
		"fallback": "fmicon:like-shapes-duotone",
	});
}

export default Component;
