import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/pwongsgdv.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/e/e1mcklbay.css';
import '../../css/i/i52l0p9cb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="pwongsgdv"/><g class="n52mgrb1s"><path class="e1mcklbay"/><path class="i52l0p9cb"/></g></g>`,
		"fallback": "fmicon:tether-usdt-twotone",
	});
}

export default Component;
