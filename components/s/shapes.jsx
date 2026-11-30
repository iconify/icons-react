import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/k/kdmg133wz.css';
import '../../css/n/nv0va7_og.css';
import '../../css/g/geka8_bpj.css';
import '../../css/v/v9ddwmc3k.css';
import '../../css/c/cl7ei3b0t.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGB1qaJepy" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="kdmg133wz"/></mask><mask id="SVGH9dT2N5s" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="nv0va7_og"/></mask></defs><g mask="url(#SVGH9dT2N5s)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGB1qaJepy)"><path class="geka8_bpj"/></g></g><g mask="url(#SVGH9dT2N5s)" transform="translate(-.664 -.664)scale(1.083)"><path class="v9ddwmc3k"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="cl7ei3b0t"/></g>`,
		"fallback": "kubai-duotone:shapes",
	});
}

export default Component;
